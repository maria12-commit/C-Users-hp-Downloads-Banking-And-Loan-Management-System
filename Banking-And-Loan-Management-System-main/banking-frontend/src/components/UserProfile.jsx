import { useEffect, useRef, useState } from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

const formatRole = (role) => {
  if (!role) return '';
  if (typeof role === 'string') return role;
  if (typeof role === 'object') {
    return role.roleName || role.name || role.displayName || String(role);
  }
  return String(role);
};

const UserProfile = () => {

  const [user, setUser] = useState(null);
  const { user: authUser } = useAuth();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: ''
  });

  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const errorShownRef = useRef(false);


  useEffect(() => {

    const userId = authUser?.userId;

    if (!userId) {
      return;
    }

    setLoading(true);
    errorShownRef.current = false;

    const controller = new AbortController();

    api.get(`/users/${userId}`, { signal: controller.signal })
      .then(res => {

        setUser(res.data);

        setFormData({
          fullName: res.data.fullName || '',
          email: res.data.email || '',
          phone: res.data.phone || ''
        });

        setLoading(false);

      })
      .catch(err => {

        if (err?.code === 'ERR_CANCELED' || err?.name === 'AbortError') {
          return;
        }

        console.error("Error fetching profile", err);

        if (!errorShownRef.current) {
          errorShownRef.current = true;
          const msg = err?.response?.data?.message
            || err?.response?.data?.error
            || err?.response?.data?.details
            || err?.response?.data?.reason
            || "Failed to load profile";
          toast.error(msg, { toastId: `profile-load-${userId}` });
        }

        setLoading(false);

      });

    return () => {
      controller.abort();
    };

  }, [authUser?.userId]);



  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };



  const handleUpdate = async () => {

    const userId = authUser?.userId;


    if (!formData.fullName || !formData.email || !formData.phone) {

      toast.error("All fields are required");
      return;

    }


    try {

      const response = await api.put(
        `/users/profile/${userId}`,
        formData
      );


      setUser(response.data);

      setEditing(false);

      toast.success("Profile updated successfully");


    } catch (error) {

      console.error("Update error", error);

      const msg = error?.response?.data?.message
        || error?.response?.data?.error
        || error?.response?.data?.details
        || error?.response?.data?.reason
        || "Failed to update profile";
      toast.error(msg, { toastId: `profile-update-${userId}` });

    }

  };



  const handleCancel = () => {

    setFormData({
      fullName: user?.fullName || '',
      email: user?.email || '',
      phone: user?.phone || ''
    });

    setEditing(false);

  };



  if (loading) {

    return (
      <div className="text-center mt-10 text-gray-600">
        Loading Profile...
      </div>
    );

  }



  return (

    <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-md mt-10">


      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        My Profile
      </h2>



      <div className="space-y-5">


        {/* Full Name */}
        <div>

          <label className="block text-sm font-medium text-gray-600 mb-1">
            Full Name
          </label>


          {editing ? (

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-300 outline-none"
            />

          ) : (

            <p className="text-lg font-semibold">
              {user?.fullName}
            </p>

          )}

        </div>



        {/* Email */}
        <div>

          <label className="block text-sm font-medium text-gray-600 mb-1">
            Email
          </label>


          {editing ? (

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-300 outline-none"
            />

          ) : (

            <p className="text-lg font-semibold">
              {user?.email}
            </p>

          )}

        </div>



        {/* Phone */}
        <div>

          <label className="block text-sm font-medium text-gray-600 mb-1">
            Phone
          </label>


          {editing ? (

            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-300 outline-none"
            />

          ) : (

            <p className="text-lg font-semibold">
              {user?.phone}
            </p>

          )}

        </div>



        {/* Role */}
        <div>

          <label className="block text-sm font-medium text-gray-600 mb-1">
            Role
          </label>


          <p className="text-lg font-semibold text-gray-700">
            {formatRole(user?.role)}
          </p>

        </div>



        {/* Buttons */}
        <div className="pt-4">


          {!editing ? (

            <button
              onClick={() => setEditing(true)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
            >
              Update Profile
            </button>


          ) : (


            <div className="flex gap-3">


              <button
                onClick={handleUpdate}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
              >
                Save
              </button>


              <button
                onClick={handleCancel}
                className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold"
              >
                Cancel
              </button>


            </div>


          )}


        </div>


      </div>


    </div>

  );
};


export default UserProfile;
