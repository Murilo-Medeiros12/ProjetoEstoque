import logout from '../dashboard/page';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Cookies from "js-cookie";
import './navBar.css';

export default function NavBar() {
      const router = useRouter();
    const [name, setName] = useState("");

    useEffect(() => {
        const userName = Cookies.get("userName");
        
        if (userName) {
            setName(userName);
        } else {
            // Caso o cookie suma por algum motivo, volta para o login
            router.push("/");
        }
    }, [router]);

    function logout() {
        Cookies.remove("logged");
        Cookies.remove("userName");
        router.push("/");
    }
  return (
    <nav>
      <h2>Seja bem vindo {name}</h2>

      <div className='butons'>
        <a href="/dashboard">Dashboard</a>
        <a href="/dashboard/produto">Produtos</a>
        <a href="/dashboard/estoque">Estoque</a>
        <button className='bntsair'onClick={logout}> Sir do Sistema </button>
      </div>
    </nav>
  );
}
