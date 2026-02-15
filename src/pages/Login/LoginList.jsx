import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { useNavigate } from 'react-router-dom';
// import UserForm from "./UserForm";
import axios from "axios";
import Table from 'react-bootstrap/Table';

const LoginList = () => {
    /* declaration of const variables */
    const navigate = useNavigate();  // use navigate
	const [aUserData, setUserData] = useState([]);  // use state

	/* fetch user list */
	const fetchUserList = async () => {
		try{
			const response = await axios.post('http://localhost:3000/user/get-user');
			console.log('User list fetched successfully', response.data);
			setUserData(response.data.data);
		}catch(err){
			console.error('Error fetching user list', err);
		}
	}

	/* To fetch user list on component mount */
	useEffect(() => {
		fetchUserList();
	}, []);  // Empty dependency array to run only once on mount


    return (
		<>
			<div>
				<h2>User List Page</h2>
				<Button variant="primary" type="submit" onClick={() => navigate('/user-form')}>
					Create
				</Button>
				{/* User list content goes here */}
			</div>
			<Table striped bordered hover>
				<thead>
					<th>ID</th>
					<th>Name</th>
					<th>Email</th>
				</thead>
				<tbody>
					{aUserData && aUserData?.map((user) => (
						<>
							<tr key={user.id}>
								<td>{user.id}</td>
								<td>{user.name}</td>
								<td>{user.email}</td>
							</tr>
						</>
						
					))}
				</tbody>
			</Table>
		</>
		
    );
}

export default LoginList;