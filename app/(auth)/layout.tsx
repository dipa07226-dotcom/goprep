import {ReactNode} from "react";
import {isAuthenticated} from "@/lib/actions/auth.action";
import {redirect} from "next/navigation";
import {async} from "@firebase/util";

const AuthLayout = async({ children }: {children:ReactNode}) => {
    const isUserAuthenticated = await isAuthenticated();

    if(isUserAuthenticated) redirect('/');

    return (
        <div className={"auth-layout"}>{children}</div>
    )
}

export default AuthLayout