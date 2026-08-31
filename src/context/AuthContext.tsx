import { createContext, useContext, useEffect, useState } from "react";
import { getMe, login as loginRequest, type MeResponse } from "../service/authService";

interface AuthContextType {
    token: string | null;
    user: MeResponse | null;
    isAuthenticated: boolean;
    loading: boolean;
    login: (username: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [token, setToken] = useState<string | null>(null);
    const [user, setUser] = useState<MeResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const isAuthenticated = token !== null;
    const login = async (username: string, password: string) => {
        const result = await loginRequest({
            username,
            password,
        });
        console.log("Token from login:", result.token);
        setToken(result.token);
        localStorage.setItem("token", result.token);
            console.log("Token in storage:", localStorage.getItem("token")); // Is it there?

        const userData = await getMe();
        setUser(userData);

    };
    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
    };
    useEffect(() => {
        const restoreAuthentication = async () => {

            const savedToken = localStorage.getItem("token");

            if (!savedToken) {
                setLoading(false);
                return;
            }
            try {
                setToken(savedToken);
                const userData= await getMe();
                setUser(userData)
            }catch (error) {
                console.error(
                        "Failed to restore authentication:",error
                    );
                    localStorage.removeItem("token");
                    setToken(null);
                    setUser(null);
            }finally{setLoading(false)}
        };
        restoreAuthentication();
    }, []);

    return (
            <AuthContext.Provider
                value={{
                    token,
                    user,
                    isAuthenticated,
                    loading,
                    login,
                    logout,
                }}
            >
                {children}
            </AuthContext.Provider>
        );
}

export function useAuth(){
    const context =useContext(AuthContext);
    if (!context){
        throw new Error("UseAuth must be used in an authprovider");
    }
    return context;
}