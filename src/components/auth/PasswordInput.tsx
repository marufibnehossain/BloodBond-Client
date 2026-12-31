"use client";

import { useState, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "../ui/input";

type PasswordInputProps = Omit<ComponentProps<typeof Input>, "type">;

export default function PasswordInput(props: PasswordInputProps) {
    const [visible, setVisible] = useState(false);

    return (
        <div className="relative">
            <Input {...props} type={visible ? "text" : "password"} className={`h-11 pr-11 ${props.className ?? ""}`} />
            <button type="button" className="absolute right-0 top-0 flex h-full w-11 items-center justify-center rounded-r-lg text-muted-foreground hover:text-foreground" onClick={() => setVisible(!visible)} disabled={props.disabled} aria-label={visible ? "Hide password" : "Show password"} aria-pressed={visible}>
                {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
        </div>
    );
}