// import { useEffect, useState } from "react";
// import {useNavigate} from "react-router-dom";

// function UserList() {
//   const [postData, setPostData] = useState([]);
//   const [loading,setLoading]=useState(false);
//   const navigate= useNavigate(); 
//   const url = "http://localhost:3000/users";

//   useEffect(() => {
//     setLoading(true);
//     getPostData();
//   }, []);

//   async function getPostData() {
//     let response = await fetch(url);
//     response = await response.json();

//     setPostData(response);
//     setLoading(false);
//   }
//   console.log(postData);

//   const deleteUser=async(id)=>{
//   let response= await fetch(url + "/"+id ,{
//    method:"Delete"
//   });
//   response=await response.json();
//   if(response)
//   {
//     alert("User deleted successfully!!!")
//   }
//   getPostData();
//   }

//   const editUser=(id)=>{
//    navigate("/edit/"+id);
//   }

//   return (
//     <div>
//       {
//       !loading ?
//       postData &&
//         postData.map((post) => {
//           return <ul key={post.name}>
//             <li>{post.name}</li>
//             <li>{post.age}</li>
//             <li>{post.email}</li>
//             <li><button onClick={()=>deleteUser(post.id)}>Delete</button></li>
//             <li><button onClick={()=>editUser(post.id)}>Edit</button></li>

//           </ul>;
//         }):
//         <h1>Data Loading...</h1>
//       }
//     </div>
//   );
// }

// export default UserList;
