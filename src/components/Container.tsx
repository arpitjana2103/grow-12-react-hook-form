import type React from "react";

type ConteinerProps = {
    children: React.ReactNode;
};

export function Container({ children }: ConteinerProps) {
    return <div className="bg-blue-50 p-4 mx-auto w-2xl">{children}</div>;
}
