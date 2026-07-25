import { useEffect, useState } from "react";
import api from "../../api/api";
import { toast } from "react-toastify";

const AccountManagement = () => {

  const [accounts, setAccounts] = useState([]);
  const [users, setUsers] = useState([]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    userId: "",
    initialBalance: ""
  });

  const [errors, setErrors] = useState({});


  useEffect(() => {
    fetchAccounts();
    fetchUsers();
  }, []);



  const fetchAccounts = async () => {
    try {

      const response = await api.get("/accounts");
      setAccounts(response.data);

    } catch(error){

      toast.error("Failed to load accounts");

    }
  };



  const fetchUsers = async () => {
    try {

      const response = await api.get("/users");
      setUsers(response.data);

    } catch(error){

      console.log(error);

    }
  };



  const validate = () => {

    let newErrors = {};


    if(!formData.userId){
      newErrors.userId = "Please select customer";
    }


    if(!formData.initialBalance){
      newErrors.initialBalance = "Initial balance is required";
    }


    if(Number(formData.initialBalance) < 0){
      newErrors.initialBalance = "Balance cannot be negative";
    }


    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;

  };



  const handleCreate = async(e)=>{

    e.preventDefault();


    if(!validate()){

      // toast.error("Please fix errors");
      return;

    }


    try{


      await api.post("/accounts",{

        userId:Number(formData.userId),
        initialBalance:Number(formData.initialBalance)

      });



      toast.success("Account created successfully");


      setFormData({
        userId:"",
        initialBalance:""
      });


      setIsModalOpen(false);

      fetchAccounts();



    }catch(error){

      toast.error(
        error.response?.data?.message ||
        "Failed creating account"
      );

    }

  };



  const handleCloseAccount = async(id, accountNumber)=>{


    const confirmClose = window.confirm(
      `Are you sure you want to close account ${accountNumber}?`
    );


    if(!confirmClose) return;



    try{


      await api.put(`/accounts/${id}/close`);


      toast.success("Account closed successfully");


      fetchAccounts();


    }catch(error){

      toast.error("Failed closing account");

    }

  };



  const handleActivateAccount = async(id, accountNumber)=>{


    const confirmActivate = window.confirm(
      `Reactivate account ${accountNumber}?`
    );


    if(!confirmActivate) return;



    try{


      await api.put(`/accounts/${id}/activate`);


      toast.success("Account activated successfully");


      fetchAccounts();


    }catch(error){

      toast.error(
        error.response?.data?.message ||
        "Failed activating account"
      );

    }

  };



  const filteredAccounts = accounts.filter(account=>{


    const searchMatch =
      account.accountNumber
      .toLowerCase()
      .includes(search.toLowerCase())

      ||

      account.accountHolder
      .toLowerCase()
      .includes(search.toLowerCase());


    const statusMatch =
      statusFilter === "" ||
      account.status === statusFilter;


    return searchMatch && statusMatch;


  });


  const statusStyles = {
    ACTIVE: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
    CLOSED: "bg-gray-100 text-gray-600 ring-1 ring-gray-200",
    BLOCKED: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  };


return (

<div className="bg-white p-4 md:p-8 rounded-2xl shadow-sm border border-gray-100">


<div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-6">


<div>
<h2 className="text-2xl font-bold text-gray-800">
Manage Accounts
</h2>
<p className="text-sm text-gray-500 mt-1">
View, create, and manage customer accounts
</p>
</div>



<button

onClick={()=>setIsModalOpen(true)}

className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-medium px-5 py-2.5 rounded-xl shadow-md shadow-green-900/10 active:scale-[0.98] transition-all duration-200 w-full sm:w-auto"

>

<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <line x1="12" y1="5" x2="12" y2="19" />
  <line x1="5" y1="12" x2="19" y2="12" />
</svg>

Create Account

</button>


</div>





<div className="flex flex-col sm:flex-row gap-3 mb-6">


<div className="relative w-full">
<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <circle cx="11" cy="11" r="8" />
  <line x1="21" y1="21" x2="16.65" y2="16.65" />
</svg>
<input

className="border border-gray-200 pl-9 pr-3 py-2.5 rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"

placeholder="Search account or holder..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>
</div>




<select

className="border border-gray-200 px-3 py-2.5 rounded-xl w-full sm:w-auto text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"

value={statusFilter}

onChange={(e)=>setStatusFilter(e.target.value)}

>


<option value="">
All Status
</option>


<option value="ACTIVE">
ACTIVE
</option>


<option value="CLOSED">
CLOSED
</option>


<option value="BLOCKED">
BLOCKED
</option>


</select>


</div>





<div className="overflow-x-auto rounded-xl border border-gray-100">


<table className="min-w-[700px] w-full">


<thead>

<tr className="bg-gray-50 border-b border-gray-100">


<th className="p-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
Account Number
</th>


<th className="p-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
Holder
</th>


<th className="p-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
Balance
</th>


<th className="p-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
Status
</th>


<th className="p-3.5 text-center text-xs font-semibold text-gray-500 uppercase tracking-wide">
Action
</th>


</tr>

</thead>





<tbody>


{filteredAccounts.map(account=>(


<tr

key={account.accountId}

className="border-b border-gray-50 last:border-0 hover:bg-gray-50/70 transition-colors"

>


<td className="p-3.5 font-medium text-gray-800">
{account.accountNumber}
</td>



<td className="p-3.5 text-gray-600">
{account.accountHolder}
</td>



<td className="p-3.5 font-semibold text-gray-800">
${account.balance}
</td>



<td className="p-3.5">


<span

className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyles[account.status] || "bg-gray-100 text-gray-600"}`}

>

{account.status}

</span>


</td>



<td className="p-3.5 text-center">


{

account.status === "ACTIVE" &&


<button

onClick={()=>
handleCloseAccount(
account.accountId,
account.accountNumber
)
}

className="inline-flex items-center gap-1 text-red-600 hover:text-red-700 font-medium text-sm hover:bg-red-50 px-3 py-1.5 rounded-lg transition"

>

Close

</button>


}



{

account.status === "CLOSED" &&


<button

onClick={()=>
handleActivateAccount(
account.accountId,
account.accountNumber
)
}

className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-medium text-sm hover:bg-emerald-50 px-3 py-1.5 rounded-lg transition"

>

Activate

</button>


}



{

account.status === "BLOCKED" &&


<span className="inline-flex items-center gap-1 text-amber-600 text-sm font-medium px-3 py-1.5">

<svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <rect x="3" y="11" width="18" height="11" rx="2" />
  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
</svg>

Locked

</span>


}



</td>


</tr>


))}


</tbody>


</table>


</div>







{isModalOpen && (


<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">


<form

onSubmit={handleCreate}

className="bg-white p-6 rounded-2xl w-full max-w-md shadow-2xl"

>


<h3 className="font-bold text-xl mb-5 text-gray-800">

Create Account

</h3>





<label className="block mb-1.5 text-sm font-medium text-gray-700">
Customer
</label>



<select

className="border border-gray-200 p-2.5 w-full mb-1 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"

value={formData.userId}

onChange={(e)=>
setFormData({
...formData,
userId:e.target.value
})
}

>


<option value="">
Select Customer
</option>


{users.map(user=>(


<option

key={user.userId}

value={user.userId}

>

{user.fullName}

</option>


))}


</select>



{
errors.userId &&

<p className="text-red-500 text-sm mb-2">

{errors.userId}

</p>

}





<label className="block mb-1.5 mt-3 text-sm font-medium text-gray-700">

Initial Balance

</label>



<input

type="number"

className="border border-gray-200 p-2.5 w-full mb-1 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"

value={formData.initialBalance}

onChange={(e)=>
setFormData({
...formData,
initialBalance:e.target.value
})
}

/>




{
errors.initialBalance &&

<p className="text-red-500 text-sm">

{errors.initialBalance}

</p>

}







<div className="flex flex-col sm:flex-row gap-3 mt-6">


<button

type="button"

onClick={()=>setIsModalOpen(false)}

className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-4 py-2.5 rounded-xl w-full transition"

>

Cancel

</button>




<button

className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium px-4 py-2.5 rounded-xl w-full shadow-md shadow-blue-900/10 active:scale-[0.98] transition-all"

>

Create

</button>



</div>



</form>


</div>


)}



</div>


);


};


export default AccountManagement;