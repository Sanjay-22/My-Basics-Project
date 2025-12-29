import React from "react";
import { Button } from "react-bootstrap";
import { useNavigate } from 'react-router-dom';
import UserForm from "./UserForm";

const UserList = () => {
    /* declaration of const variables */
    const navigate = useNavigate();  // use navigate
    return (
			<div>
				<h2>User List Page</h2>
				<Button variant="primary" type="submit" onClick={() => navigate('/user-form')}>
					Create
				</Button>
				{/* User list content goes here */}
			</div>
    );
}

export default UserList;