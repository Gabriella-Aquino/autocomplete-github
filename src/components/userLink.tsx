import React from "react";

interface UserLinkProps {
  username: string;
  href: string;
}

function UserLink({ username, href }: UserLinkProps) {
  return (
    <div className="flex w-full p-3 text-gray-900 hover:bg-gray-300 focus-within:bg-gray-300">
      <a className="w-full h-full focus:outline-none" href={href} target="_blank">
        {username}
      </a>
    </div>
  );
}

export default UserLink;
