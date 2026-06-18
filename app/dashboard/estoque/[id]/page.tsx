'use client';

import { useParams } from 'next/navigation';
import NavBar from '@/app/components/navBar';
import ProdutosForm from '@/app/components/ProdutosForm';
import '@/app/formStyle.css';
import FormEstoque from '@/app/components/formEstoque';

export default function EditarEstoquePage() {
    const params = useParams();
    const id = Number(params.id);

    return (
        <>
            <NavBar />
            <FormEstoque estoqueId={id} />
        </>
    );
}