import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { useDebounce } from "./useDebounce";
import { searchUsers } from "./libs/axios";
import UserLink from "./components/userLink";
import type { User } from "./types/user";

function App() {
  const [search, setSearch] = useState("");

  const debounce = useDebounce(search, 300);

  const { data: result } = useQuery({
    queryKey: ["users", debounce],
    queryFn: () => searchUsers(debounce, 5),
    enabled: !!debounce.trim(),
  });

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  return (
    <div className="min-h-screen flex flex-col gap-5 justify-start mt-36 items-center">
      <h1 className="text-2xl font-bold">Autocomplete</h1>
      <h2 className="text-[18px]">Pesquise usuários do GitHub</h2>
      <div className="flex flex-col w-87.5">
        <input
          className=" z-10 p-1 px-3 rounded-2xl border border-gray-300 bg-transparent w-full"
          autoFocus
          value={search}
          onChange={onChange}
        />

        {result && (
          <div className="bg-white rounded-lg overflow-hidden">
            {result.data.items.map((user: User) => (
              <UserLink
                username={user.login}
                href={user.html_url}
                key={user.id}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
