import useUsers from "../../hooks/useUsers";

function UserList() {
  const { data: users, isLoading, error } = useUsers();

  if (isLoading) return <p>در حال بارگذاری...</p>;
  if (error) return <p>خطا: {error.message}</p>;

  return (
    <div>
      <h2>لیست کاربران</h2>
      <ul>
        {users?.map((user) => (
          <li key={user.id}>
            {user.name} | {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
