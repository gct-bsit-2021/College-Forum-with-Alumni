"use client";

import { Shell } from "../../components/shell";
import { UserManagement } from "./components/user-management";

export default function UsersPage() {
  return (
    <Shell>
      <UserManagement />
    </Shell>
  );
}
