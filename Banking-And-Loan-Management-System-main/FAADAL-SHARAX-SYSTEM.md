
# FAADAL & SHARAX DHAMMAAN NIDAAMKA - BANKING & LOAN MANAGEMENT SYSTEM

Warbixintan waxay sharaxaysaa si qoto dheer dhammaan qaybaha nidaamka (Backend + Frontend), sideeda ay isku xidhan yihiin, wax walba oo shaqada ay qabataan, iyo validations-ka ku jira.

---

## QAYBTI 1: QAABDHEEDKA NIDAAMKA (OVERVIEW)

Nidaamku wuxuu ka kooban yahay 2 qayb waaweyn:

```
Banking-And-Loan-Management-System/
├── Banking-Loan-Management-System-main/   ← JAVA BACKEND (Spring Boot)
│   └── src/main/java/.../Banking/Loan/
│       ├── config/         ← Nidaamka Security + DataSeeder
│       ├── controller/     ← REST APIs (Endpoints)
│       ├── dto/            ← Request + Response objects
│       │   ├── request/
│       │   └── response/
│       ├── entity/         ← Database Tables (Classes)
│       ├── enums/          ← Qiimayaal go'an (ADMIN/CUSTOMER/LOAN_OFFICER, IWM)
│       ├── exception/      ← Kormeeraha qaladaadka
│       ├── repository/     ← Database Queries (Spring Data JPA)
│       ├── service/        ← Dhisalka shaqada (Business Logic)
│       │   ├── interfaces/
│       │   └── impl/
│       └── util/           ← JWT + Generators (Account/Loan Numbers)
│
└── banking-frontend/                       ← REACT FRONTEND (UI)
    └── src/
        ├── api/            ← Axios (backend u soo dirid)
        ├── components/     ← Jajabado laga qaybsado (Forms, Reports, IWM)
        ├── context/        ← Auth (User login/logout, token)
        ├── layouts/        ← Sidebar + Header templates
        ├── pages/          ← Pages (admin/user/auth)
        └── routes/         ← Protected Routes (Role Authorization)
```

---

## QAYBTI 2: BACKEND - QAABDHEEDKA QALABKA

### 2.1 Package: `entity` - Jadwalka Database-ka (Tables)
**Waa classes-ka 6ta ee isku dhafka tables-ka PostgreSQL-ka (pgAdmin).** Waxay leeyihiin annotations `@Entity` iyo `@Table`. Waxa isticmaalaya Lombok `@Data` oo si toos ah u samaynaya getters/setters/toString/equals/constructors.

| Class (Entity) | Jadwalka pgAdmin | Sharax |
|---|---|---|
| **User.java** | `users` | Isticmaalayaasha (Admin, Officer, Customer). Qeybta hoose: `userId`, `fullName`, `email`, `password` (encrypted), `phone`, `createdAt`. **Xidhiidh:** Many-to-One → `Role` |
| **Role.java** | `roles` | Roles-ka 3: ADMIN, LOAN_OFFICER, CUSTOMER. Qeebta: `roleId`, `roleName` (Enum), `description`, `createdAt` |
| **Account.java** | `accounts` | Account-yada lacagta. Qeebta: `accountId`, `accountNumber` (Unique), `balance` (DECIMAL 18,2), `status` (ACTIVE/CLOSED/BLOCKED), `createdAt`. **Xidhiidh:** Many-to-One → `User` |
| **Loan.java** | `loans` | Amaahida (Loans). Qeebta: `loanId`, `loanNumber` (Unique), `loanAmount`, `interestRate`, `durationMonths`, `totalRepayment`, `status` (PENDING/APPROVED/REJECTED/PAID), `applicationDate`, `approvalDate`. **Xidhiidh:** Many-to-One → `User` (Customer) |
| **Transaction.java** | `transactions` | Hawlaha lacagta (deposit, transfer, IWM). Qeebta: `transactionId`, `amount`, `transactionType` (DEPOSIT/WITHDRAW/TRANSFER_IN/TRANSFER_OUT), `description`, `destinationAccount`, `transactionDate`. **Xidhiidh:** Many-to-One → `Account` |
| **RepaymentSchedule.java** | `repayment_schedule` | Jadwalka bixinta amaahida (Installments). Qeebta: `repaymentId`, `installmentNumber`, `installmentAmount`, `dueDate`, `paymentDate`, `paymentStatus` (PENDING/PAID/OVERDUE). **Xidhiidh:** Many-to-One → `Loan` |

---

### 2.2 Package: `enums` - Qiimayaal Go'an (Constants)
Wax ka kooban classes-ka 6ta oo leh qiimo aan isbeddelin karin:
```
ADMIN / CUSTOMER / LOAN_OFFICER        ← RoleType.java
ACTIVE / CLOSED / BLOCKED               ← AccountStatus.java
PENDING / APPROVED / REJECTED / PAID    ← LoanStatus.java
PENDING / PAID / OVERDUE                ← PaymentStatus.java
DEPOSIT / WITHDRAW / TRANSFER_IN / OUT  ← TransactionType.java
```

---

### 2.3 Package: `dto/request` - Data ay User soo galinayo (Input Validation)
**Waa classes-ka 14-ka ee validations-ka ku jira!** Marka user/frontend wax soo dirayo, Spring waxay ku check-gareysaa annotations sida `@NotBlank`, `@Size`, `@Email`, `@NotNull`, `@Min`, IWM. Haddii sax ahaan maqnaa, **400 Bad Request** ayaa laga soo noqdaa!

#### ⭐ VALIDATIONS - QAABDHEEDKA SHARAX:

##### 1. `RegisterRequest.java` (Gelis user cusub)
```java
@NotBlank(message = "Full name is required")    ← Reebin jajabada sax ah
private String fullName;

@NotBlank @Email(message = "Invalid email")     ← Email sax ah waa inuu ahaado
private String email;

@NotBlank @Size(min = 6, message = "Min 6 chars") ← Password yahay 6 char ugu yaraan
private String password;
```

##### 2. `LoginRequest.java` (Login)
```java
@NotBlank(message = "Email required")   ← Email waa in la bixiyaa
@Email                                  ← Email sax ah
private String email;

@NotBlank(message = "Password required") ← Password waa in la bixiyaa
private String password;
```

##### 3. `AccountRequest.java` (Samey account cusub)
```java
@NotNull(message = "User ID required")  ← User-ka waa la ogyahay
private Long userId;

@DecimalMin(value = "0.00", message = "Balance ≥ 0") ← Lacagta xumaanta kama ahan
private BigDecimal initialBalance;
```

##### 4. `LoanRequest.java` (Codsiga amaahid)
```java
@NotNull(message = "Amount required")
@DecimalMin(value = "100.00", message = "Min $100")  ← Ugu yaraan $100
private BigDecimal loanAmount;

@NotNull(message = "Duration required")
@Min(value = 1, message = "Min 1 month")              ← Ugu yaraan 1 bil
private Integer durationMonths;
```

##### 5. `TransferRequest.java` (Wareejin lacag)
```java
@NotBlank(message = "Destination account required")   ← Account ugu wareejinayo
private String destinationAccountNumber;

@NotNull(message = "Amount required")
@DecimalMin(value = "1.00", message = "Min $1")       ← $1 ugu yaraan
private BigDecimal amount;
```

##### 6. DTO-yada kale (request):
- `DepositRequest.java`: `@NotNull @DecimalMin("0.01") amount`
- `WithdrawRequest.java`: `@NotNull @DecimalMin("0.01") amount`
- `LoanApprovalRequest.java`: `@NotNull Double interestRate`
- `LoanPaymentRequest.java`: `@NotNull Long repaymentId`
- `TransactionRequest.java`: `@NotNull amount`, `@NotNull type`
- `RoleRequest.java`: `@NotBlank roleName`
- `UpdateProfileRequest.java`: Validation yar oo email/fullName ah
- `UserRequest.java`: Full CRUD user validation

---

### 2.4 Package: `dto/response` - Data ay backend soo celiyaa (Output)
**Classes 6-ka:** UserResponse, AccountResponse, LoanResponse, TransactionResponse, RepaymentScheduleResponse, RoleResponse.

Wax ka kooban fields-ka kaliya oo u baahan frontend-ka (password-kuma jiraan!). Tusaale:
- `UserResponse.java`: `userId`, `fullName`, `email`, `phone`, `role`, `createdAt` → **PASSWORD MA JIRTO!**
- `LoanResponse.java`: `customer` (marka la bixiyo full name user-ka, ma aha userId!), `status`, `loanNumber`, IWM

---

### 2.5 Package: `repository` - Database Access (JPA Queries)
Wax ka kooban 6 interface oo isticmaalaya **Spring Data JPA**:
- `UserRepository extends JpaRepository<User, Long>` → Wuxuu leeyahay: `findByEmail(String email)` (Custom query!)
- `RoleRepository extends JpaRepository<Role, Long>` → `findByRoleName(RoleType roleName)`
- `AccountRepository extends JpaRepository<Account, Long>` → `findByUserUserId(Long userId)`, `existsByAccountNumber(String)`, `findByAccountNumber(String)`
- `LoanRepository extends JpaRepository<Loan, Long>` → `findByUserUserId(Long userId)`
- `TransactionRepository extends JpaRepository<Transaction, Long>` → `findByAccountAccountId(Long accountId)`
- `RepaymentScheduleRepository extends JpaRepository<RepaymentSchedule, Long>` → `findByLoanLoanId(Long loanId)`

SIDA AY SHUQEENAYSO: Service layer → `userRepository.findById(id)` → ORM (Hibernate) → SQL Query → PostgreSQL → ku celin Object!

---

### 2.6 Package: `service/interfaces` + `service/impl` - Business Logic
#### Qaabdheedo: `Interface` (sharaxo) → `Impl` (dhab ahaan shaqeynta)

| Interface | Impl Class | Wax qabtaan (shaqada muhiimka ah) |
|---|---|---|
| UserService | UserServiceImpl | - createUser (password encode, role check)<br>- getAllUsers (Role name soo bax)<br>- updateProfile |
| AccountService | AccountServiceImpl | - createAccount (generate account #)<br>- deposit/withdraw (balance check)<br>- close/activateAccount |
| LoanService | LoanServiceImpl | - applyLoan → PENDING<br>- approveLoan → account ku daro lacagta, transaction samey, schedule generate<br>- rejectLoan → REJECTED<br>- payLoan → PAID<br>- getAllLoans |
| TransactionService | TransactionServiceImpl | - transfer lacag (account2 ka saaro, account2 ku daro, 2 transactions samey: TRANSFER_OUT + TRANSFER_IN)<br>- Insufficient balance exception |
| RepaymentScheduleService | RepaymentScheduleServiceImpl | - payInstallment → PAID marka lagu bixiyo |
| RoleService | RoleServiceImpl | - CRUD roles |

**⭐ Validations ku jira Service Layer (Markasta Controller ka dib):**
- AccountService.withdraw: Haddii `balance.compareTo(amount) < 0` → **InsufficientBalanceException** (400 Bad Request)
- LoanService.approveLoan: Haddii account ACTIVE maqnaa → **ResourceNotFoundException**
- LoanService.payLoan: Haddii status APPROVED maqnaa → RuntimeException
- LoanService.deleteLoan: Haddii status REJECTED maqnaa → RuntimeException
- UserService.createUser: Haddii email horay loo isticmaalay → **DuplicateResourceException** (409 Conflict)

---

### 2.7 Package: `controller` - REST API Endpoints (Port)
Wax ka kooban 7 controller, kaliya shaqadoodu waa: Request qabsado → Service ku bixi → Response celi.

| Controller | Base URL | Endpoints |
|---|---|---|
| **AuthController** | `/api/auth` | - `POST /login` → Check credentials → JWT token return<br>- `POST /register` → User customer samey + JWT |
| **UserController** | `/api/users` | - `GET /` → Dhammaan users<br>- `GET /{id}` → Hal user<br>- `PUT /{id}` → Update<br>- `DELETE /{id}` → Delete<br>- `PUT /profile/{id}` → Profile update |
| **AccountController** | `/api/accounts` | - `GET /` → Dhammaan accounts<br>- `POST /` → Account samey<br>- `PUT /{id}/deposit`<br>- `PUT /{id}/close`<br>- `PUT /{id}/activate` |
| **LoanController** | `/api/loans` | - `GET /` → Dhammaan loans<br>- `POST /` → Apply loan<br>- `PUT /{loanId}/approve`<br>- `PUT /{loanId}/reject`<br>- `PUT /{id}/pay` → Markuu dhammeeyo |
| **TransactionController** | `/api/transactions` | - `GET /`<br>- `POST /transfer` → Lacag wareeji |
| **RepaymentScheduleController** | `/api/repayments` | - `GET /loan/{loanId}` → Installments kasta loan ah<br>- `PUT /pay` → Hal installment bixi |
| **RoleController** | `/api/roles` | - CRUD roles |

**SIDE AY ISKU XIDHAN YIHIIN (FLOW):**
```
Frontend (React) 
    ↓ HTTP Request (Axios)  /api/loans  + JWT Header
    ↓
SecurityConfig (Spring) → JwtAuthFilter → JwtUtil → Role check (ROLE_ADMIN?)
    ↓
LoanController.getAll() method
    ↓
loanService.getAllLoans()
    ↓
loanRepository.findAll() → Hibernate ORM
    ↓
PostgreSQL bank_db → ku noqdo List<Loan> objects
    ↓
LoanServiceImpl.map() → ModelMapper → List<LoanResponse> (customer name etc)
    ↓
JSON Response (200 OK) → Frontend ku muuji Dashboard cards!
```

---

### 2.8 Package: `config` - Nidaamka Security + DataSeeder

#### ⭐ 1. `SecurityConfig.java` - Xaqiijinta Amniga
```java
// CORS: Frontend 5173 kaliya ayey u acces karan kartida
config.setAllowedOrigins(List.of("http://localhost:5173"));

// Endpoints Security:
.requestMatchers("/api/auth/login", "/api/auth/register").permitAll()  ← Login/Register waad isticmaali kartaa without token

.requestMatchers("/api/transactions/**").hasAnyAuthority("ROLE_ADMIN", "ROLE_CUSTOMER", "ROLE_LOAN_OFFICER")
                                ↑↑↑↑ - 3 roles-kaba waa isticmaali karaa

.requestMatchers("/api/loans/**").hasAnyAuthority(...)  ← Sidoo kale
```

#### ⭐ 2. `JwtAuthFilter.java` - JWT Token Kormeer
**Line 41-55:** Request ka ka soo qaado `Authorization: Bearer <token>` header. Haddii token maqnaa → 401 Unauthorized!
**Line 57-73:** JwtUtil.extractEmail() + extractRole() ka bax → Authorities ku daro (ROLE_ADMIN) → SecurityContext ku kaydso!

#### ⭐ 3. `JwtUtil.java` - JWT Abuur + Kormeer
- `generateToken(email, role)`: JWT samey (Secret key: "my-secret-key-...", 24 saac)
- `extractEmail(token)`: Subject-ka ka bax
- `extractRole(token)`: Claim "role" ka bax (ADMIN/CUSTOMER/LOAN_OFFICER)

#### ⭐ 4. `DataSeeder.java` - Data Bilow (Demo Data - Si toos ah loogu daro!)
Implements `CommandLineRunner` = Marka Application la furdo, si toos ah wuxuu shaqeeyaa:
1. seedRoles() → 3 roles (ADMIN/LOAN_OFFICER/CUSTOMER)
2. seedUsers() → 10 users (admin + 4 officers + 5 customers)
3. seedAccounts() → 6 accounts (balances: 2311, 900, 3001.50, 608.50, 5100, 100)
4. seedLoansAndRepayments() → 7 loans (4 APPROVED, 3 REJECTED, 1 PAID) + repayment schedules
5. seedTransactions() → 6 deposits + 2 transfers ($100 transfer out/in)

#### ⭐ 5. Kale:
- `ModelMapperConfig.java`: ModelMapper bean samey (Entity ↔ DTO mapping)
- `PasswordEncoderConfig.java`: BCryptPasswordEncoder bean samey (passwords si la xidhiidho)

---

### 2.9 Package: `exception` - Qaladaadka + Global Handler
| Exception | HTTP Code | Markasta la isticmaalay |
|---|---|---|
| ResourceNotFoundException | 404 Not Found | User/Account/Loan maqnaa id-ka la raadinayo |
| DuplicateResourceException | 409 Conflict | Email/Account number horay loo isticmaalay |
| InsufficientBalanceException | 400 Bad Request | Account ku lacag ku filan maqnaa |

**GlobalExceptionHandler.java:**
Dhammaan exceptions-ka kor ku xusan ayaa wada hagaagiya → JSON response:
```json
{
  "message": "Account not found.",
  "status": 404,
  "timestamp": "2026-07-24T..."
}
```

---

### 2.10 Package: `util` - Generators (Account/Loan Numbers)
- `AccountNumberGenerator.java`: Unique account # (Prefix ACC + 8 digits) + check duplicate accountRepository.existsByAccountNumber()
- `LoanNumberGenerator.java`: Unique loan # (Prefix LN-YYYYMM + 4 digits) + duplicate check

---

## QAYBTI 3: FRONTEND (REACT) - QAABDHEEDKA

### 3.1 Structure:
```
banking-frontend/src/
├── api/api.js              ← Axios baseURL: http://localhost:8080/api + JWT interceptor
├── api/transactionService.js ← Transactions API wrapper
├── context/AuthContext.jsx  ← Global State (user, login/logout, localStorage token save)
├── routes/ProtectedRoute.jsx ← Role authorization (haddii allowedRole ka baddal, redirect!)
├── layouts/
│   └── LoanOfficerDashboard.jsx ← Sidebar + Outlet for /officer/* pages
├── components/ (8 reusable)
│   ├── LoanDashboard.jsx
│   ├── RepaymentSidebar.jsx
│   ├── SystemReports.jsx
│   ├── TransactionForm.jsx
│   ├── TransferForm.jsx
│   ├── UserProfile.jsx
│   └── IWM
├── pages/
│   ├── auth/ (login/register pages)
│   ├── admin/ (5 pages - Overview, LoanMgmt, UserMgmt, AccountMgmt, EditUser)
│   └── user/ (6 pages - Accounts, Transactions, LoanApp, MyLoans, Repayment, Dashboard)
└── App.jsx  ← BrowserRouter + Routes definition (ADMIN / USER / OFFICER)
```

### 3.2 App.jsx - Router Sidee u xidhan yahay:
Waa 3 Protected Route groups:
```
/admin/*        → allowedRole="ADMIN"          → Overview / Loans / Users / Accounts / Reports
/user/*         → allowedRole="CUSTOMER"       → Accounts / Transactions / ApplyLoan / MyLoans / Transfer
/officer/*      → allowedRole="LOAN_OFFICER"   → Overview / Loan Requests / Profile  ←⭐ Sidoo kale Overview.jsx (wuxuu isticmaalaya!)
```

### 3.3 Flow si sax ah (Officer Login Example):
1. User taga `/` (LoginPage.jsx) → gal `officer@bank.com` + `officer123`
2. AuthContext.login() → `api.post('/auth/login', {email, password})`
3. Backend AuthController: userRepository.findByEmail() → passwordEncoder.matches() → 200 OK: `{token, role, userId, fullName}`
4. Frontend: `localStorage.setItem('token', token)` + `localStorage.setItem('user', {...})`
5. ProtectedRoute `allowedRole=LOAN_OFFICER` check user.role === "LOAN_OFFICER" → LoanOfficerDashboard.jsx render!
6. Tagta `/officer/overview` → Overview.jsx useEffect → fetchStats()
7. `api.get('/loans')` + `api.get('/accounts')` + `api.get('/users')` → **JWT header si toos ah ku daro Axios interceptor api.js:7-11**
8. Promise.allSettled (haddii hal mid fail, kale waa shaqeeya) → cards-ka ku muuji!

### 3.4 api.js - JWT Auto Interceptor!
Line 7-15: Walba request ayey u baahan tahay, si toos ah ku daro:
```javascript
const token = localStorage.getItem('token');
if (token) {
  config.headers.Authorization = `Bearer ${token}`;
}
```
Tani waxay ka fududeynaysaa in mar walba manual token ku dari dido!

---

## QAYBTI 4: QAABDHEEDKA 2-JEEGA (SIDE U ISKU XIDHAN YIHIIN)

```
═══════════════════════════════════════════════════════════════════
                    USER BROWSER (localhost:5173)
                              ↓
                      REACT FRONTEND (banking-frontend/)
  ┌─────────────────────────────────────────────────────────────┐
  │  pages/admin/Overview.jsx → fetchStats()                    │
  │         ↓ api.get('/loans'), api.get('/accounts'), /users  │
  │  api/api.js (Axios + Authorization: Bearer JWT header)     │
  └──────────────────────────┬──────────────────────────────────┘
                             ↓ HTTP PORT 8080
═══════════════════════════════════════════════════════════════════
                  SPRING BOOT BACKEND (localhost:8080)
  ┌─────────────────────────────────────────────────────────────┐
  │  1) SecurityConfig CORS → 5173 origin allowed? OK          │
  │  2) JwtAuthFilter → JwtUtil.extractRole() → ROLE_...       │
  │  3) hasAnyAuthority ROLE_LOAN_OFFICER passed? OK           │
  ├─────────────────────────────────────────────────────────────┤
  │  CONTROLLER:  LoanController.getAll()                      │
  │                 ↓ loanService.getAllLoans()                 │
  │  SERVICE:     LoanServiceImpl → loanRepository.findAll()   │
  │                 ↓ this::map → modelMapper + customer name   │
  │  REPOSITORY:  LoanRepository (JPA) → Hibernate ORM         │
  │                 ↓ SQL SELECT * FROM loans                   │
  │  DATABASE:    PostgreSQL 18 @ localhost:5432/bank_db       │
  └──────────────────────────┬──────────────────────────────────┘
                             ↓ List<LoanResponse> JSON
═══════════════════════════════════════════════════════════════════
                       FRONTEND RENDER UPDATE:
            Cards muuji: Total Loans=7, Accounts=6, Officers=4!
═══════════════════════════════════════════════════════════════════
```

---

## QAYBTI 5: CREDENTIALS + HOW TO TEST

### Backend Properties (application.properties):
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/bank_db
spring.datasource.username=postgres
spring.datasource.password=mariaA123
spring.jpa.hibernate.ddl-auto=update   ← Marka run samey, tables si toos ah u sameysaa!
```

### Login Credentials (DataSeeder wuxuu sameeyey):
| Email | Password | Role |
|---|---|---|
| `admin@bank.com` | `admin123` | ADMIN |
| `officer@bank.com` | `officer123` | LOAN_OFFICER |
| `officer2@bank.com` (Anuu Ibraahim) | `officer123` | LOAN_OFFICER |
| `officer3@bank.com` (Cabdi Najiib) | `officer123` | LOAN_OFFICER |
| `officer4@bank.com` (Farax Cali) | `officer123` | LOAN_OFFICER |
| `customer@bank.com` | `customer123` | CUSTOMER |
| `cumar@bank.com` | `customer123` | CUSTOMER |
| `mohamed@bank.com` | `customer123` | CUSTOMER |
| `ali@bank.com` | `customer123` | CUSTOMER |
| `amina@bank.com` | `customer123` | CUSTOMER |

---

Waa dhammaan! Qeyb walba way sharax muuqataa, sideeda ay isku xirantahay, validations, iyo wax walba!
