"use client";

import React, { useEffect } from "react";
import PageTitle from "../components/ui/PageTitle";
import { useFetchUsers, useUsers } from "../stores/userStore";
import Link from "next/link";

const Users = () => {
  const users = useUsers();
  const fetchUsers = useFetchUsers();

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <section>
      <PageTitle title="Пользователи" />
      <ul className="flex flex-col gap-5 columns-2 mt-5">
        {users &&
          users.length > 0 &&
          users.map((user) => (
            <Link href={`/users/${user.id}`} key={user.id}>
              {user.name}
            </Link>
          ))}
      </ul>
    </section>
  );
};

export default Users;
