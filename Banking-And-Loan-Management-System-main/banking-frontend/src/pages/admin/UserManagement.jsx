import { useEffect, useState } from "react";
import api from "../../api/api";
import { toast } from "react-toastify";

const UserManagement = () => {

  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");

  const [errors, setErrors] = useState({});

  const emptyForm = {
    userId: null,
    fullName: "",
    email: "",
    password: "",
    phone: "",
    roleId: ""
  };


  const [formData, setFormData] = useState(emptyForm);

  const [isModalOpen, setIsModalOpen] = useState(false);



  useEffect(() => {

    fetchUsers();
    fetchRoles();

  }, []);



  const fetchUsers = async () => {

    try {

      const response = await api.get("/users");

      setUsers(response.data);

    } catch(error){

      toast.error("Failed to load users");

    }

  };



  const fetchRoles = async () => {

    try {

      const response = await api.get("/roles");

      setRoles(response.data);

    } catch(error){

      console.log(error);

    }

  };



  const validate = () => {

    const newErrors = {};


    if(!formData.fullName.trim())
      newErrors.fullName="Full name is required";


    if(!formData.email.trim())
      newErrors.email="Email is required";


    if(!formData.phone.trim())
      newErrors.phone="Phone is required";


    if(!formData.userId && !formData.password)
      newErrors.password="Password is required";


    if(!formData.roleId)
      newErrors.roleId="Role is required";


    setErrors(newErrors);


    return Object.keys(newErrors).length === 0;

  };



  const handleSave = async(e)=>{

    e.preventDefault();


    if(!validate()){

      // toast.error("Please fix the errors");

      return;

    }


    try{


      if(formData.userId){

        await api.put(
          `/users/${formData.userId}`,
          formData
        );

        toast.success("User updated successfully");


      }else{


        await api.post(
          "/users",
          formData
        );

        toast.success("User created successfully");

      }



      setIsModalOpen(false);

      setFormData(emptyForm);

      fetchUsers();



    }catch(error){

      console.error("Save user FAILED:", {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message,
        payload: formData
      });

      const data = error.response?.data;
      const msg =
        (data && (data.message || data.error || data.details || data.reason)) ||
        (typeof data === "string" ? data : null) ||
        error.message ||
        "Error saving user";

      toast.error(msg);

    }

  };



  const handleDelete = async(id)=>{


    if(window.confirm("Are you sure?")){


      try{

        await api.delete(`/users/${id}`);

        toast.success("User deleted");

        fetchUsers();


      }catch(error){

        toast.error("Delete failed");

      }

    }

  };



  const filteredUsers = users.filter(user=>{


    const matchName =
      user.fullName
      .toLowerCase()
      .includes(search.toLowerCase());


    const matchRole =
      roleFilter === "" ||
      user.role === roleFilter;


    return matchName && matchRole;

  });


  const roleStyles = {
    ADMIN: "bg-purple-50 text-purple-700 ring-1 ring-purple-200",
    CUSTOMER: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
    LOAN_OFFICER: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200",
  };




  return (

<div className="bg-white p-4 md:p-8 rounded-2xl shadow-sm border border-gray-100">


<div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-6">


<div>
<h3 className="text-2xl font-bold text-gray-800">
Manage Users
</h3>
<p className="text-sm text-gray-500 mt-1">
Create, edit, and manage system users
</p>
</div>


<button
onClick={()=>{

setFormData(emptyForm);
setIsModalOpen(true);

}}
className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-medium px-5 py-2.5 rounded-xl shadow-md shadow-green-900/10 active:scale-[0.98] transition-all duration-200 w-full sm:w-auto"
>
<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <line x1="12" y1="5" x2="12" y2="19" />
  <line x1="5" y1="12" x2="19" y2="12" />
</svg>
Create User
</button>


</div>





<div className="flex flex-col md:flex-row gap-3 mb-6">


<div className="relative w-full">
<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <circle cx="11" cy="11" r="8" />
  <line x1="21" y1="21" x2="16.65" y2="16.65" />
</svg>
<input

className="border border-gray-200 pl-9 pr-3 py-2.5 rounded-xl w-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"

placeholder="Search by name..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>
</div>




<select

className="border border-gray-200 px-3 py-2.5 rounded-xl w-full md:w-auto text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"

value={roleFilter}

onChange={(e)=>setRoleFilter(e.target.value)}

>

<option value="">
All Roles
</option>

<option value="ADMIN">
ADMIN
</option>

<option value="CUSTOMER">
CUSTOMER
</option>

<option value="LOAN_OFFICER">
LOAN_OFFICER
</option>


</select>


</div>





<div className="overflow-x-auto rounded-xl border border-gray-100">


<table className="min-w-[700px] w-full">


<thead>

<tr className="bg-gray-50 border-b border-gray-100">


<th className="p-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
Name
</th>


<th className="p-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
Email
</th>


<th className="p-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
Role
</th>


<th className="p-3.5 text-center text-xs font-semibold text-gray-500 uppercase tracking-wide">
Actions
</th>


</tr>

</thead>





<tbody>


{filteredUsers.map(user=>(


<tr 

key={user.userId}

className="border-b border-gray-50 last:border-0 hover:bg-gray-50/70 transition-colors"

>


<td className="p-3.5 font-medium text-gray-800">
{user.fullName}
</td>



<td className="p-3.5 text-gray-600">
{user.email}
</td>



<td className="p-3.5">

<span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${roleStyles[user.role] || "bg-gray-100 text-gray-600"}`}>
{user.role}
</span>

</td>



<td className="p-3.5 text-center">


<div className="flex items-center justify-center gap-2">

<button

className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium text-sm hover:bg-blue-50 px-3 py-1.5 rounded-lg transition"

onClick={()=>{

setFormData({

...user,

password:"",

roleId:
roles.find(r=>r.roleName===user.role)?.roleId || ""

});


setIsModalOpen(true);

}}

>

Edit

</button>





<button

className="inline-flex items-center gap-1 text-red-600 hover:text-red-700 font-medium text-sm hover:bg-red-50 px-3 py-1.5 rounded-lg transition"

onClick={()=>handleDelete(user.userId)}

>

Delete

</button>

</div>



</td>


</tr>


))}


</tbody>


</table>


</div>







{isModalOpen && (


<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">


<form

onSubmit={handleSave}

className="bg-white p-6 md:p-8 rounded-2xl w-full max-w-md shadow-2xl"

>


<h3 className="font-bold text-xl mb-5 text-gray-800">

{formData.userId ? "Edit User":"Create User"}

</h3>





<label className="block mb-1.5 text-sm font-medium text-gray-700">
Full Name
</label>

<input

className="border border-gray-200 p-2.5 w-full mb-1 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"

placeholder="Full Name"

value={formData.fullName}

onChange={(e)=>

setFormData({

...formData,

fullName:e.target.value

})

}

/>



{errors.fullName &&

<p className="text-red-500 text-sm mb-2">

{errors.fullName}

</p>

}






<label className="block mb-1.5 mt-3 text-sm font-medium text-gray-700">
Email
</label>

<input

className="border border-gray-200 p-2.5 w-full mb-1 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"

placeholder="Email"

value={formData.email}

onChange={(e)=>

setFormData({

...formData,

email:e.target.value

})

}

/>



{errors.email &&

<p className="text-red-500 text-sm mb-2">

{errors.email}

</p>

}







<label className="block mb-1.5 mt-3 text-sm font-medium text-gray-700">
Phone
</label>

<input

className="border border-gray-200 p-2.5 w-full mb-1 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"

placeholder="Phone"

value={formData.phone}

onChange={(e)=>

setFormData({

...formData,

phone:e.target.value

})

}

/>



{errors.phone &&

<p className="text-red-500 text-sm mb-2">

{errors.phone}

</p>

}






{!formData.userId &&

<>
<label className="block mb-1.5 mt-3 text-sm font-medium text-gray-700">
Password
</label>

<input

type="password"

className="border border-gray-200 p-2.5 w-full mb-1 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"

placeholder="Password"

value={formData.password}

onChange={(e)=>

setFormData({

...formData,

password:e.target.value

})

}

/>
</>

}


{errors.password &&

<p className="text-red-500 text-sm mb-2">

{errors.password}

</p>

}





<label className="block mb-1.5 mt-3 text-sm font-medium text-gray-700">
Role
</label>

<select

className="border border-gray-200 p-2.5 w-full rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"

value={formData.roleId}

onChange={(e)=>

setFormData({

...formData,

roleId:Number(e.target.value)

})

}

>


<option value="">
Select Role
</option>


{roles.map(role=>(


<option

key={role.roleId}

value={role.roleId}

>

{role.roleName}

</option>


))}


</select>



{errors.roleId &&

<p className="text-red-500 text-sm mt-1">

{errors.roleId}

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

Save

</button>


</div>





</form>


</div>


)}



</div>

);
};


export default UserManagement;