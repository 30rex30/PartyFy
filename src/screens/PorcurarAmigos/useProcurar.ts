import { useState, useEffect } from 'react';
import { supabase } from '../../services/supabase';

export interface PerfilUsuario {
    id: string;
    username: string;
    statusAmizade: 'none' | 'pending_sent' | 'pending_received' | 'accepted';
    idRelacao?: string;
}

export function useProcurar() {
    const [pesquisa, setPesquisa] = useState('');
    const [usuarios, setUsuarios] = useState<PerfilUsuario[]>([]);
    const [carregando, setCarregando] = useState(false);
    const [meuId, setMeuId] = useState<string | null>(null);

    useEffect(() => {
        async function obterMeuId() {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) setMeuId(user.id);
        }
        obterMeuId();
    }, []);

    async function buscarUsuarios(texto: string) {
        if (!texto.trim() || !meuId) {
            setUsuarios([]);
            return;
        }

        setCarregando(true);
        try {
            const { data: perfis, error: errPerfis } = await supabase
                .from('profiles')
                .select('id, username')
                .ilike('username', `%${texto.trim()}%`)
                .not('id', 'eq', meuId)
                .limit(10);

            if (errPerfis) throw errPerfis;

            if (perfis) {
                const { data: amizades } = await supabase
                    .from('friendships')
                    .select('id, sender_id, receiver_id, status')
                    .or(`sender_id.eq.${meuId},receiver_id.eq.${meuId}`);

                const mapeados = perfis.map((u: any) => {
                    const relacao = amizades?.find(f => f.sender_id === u.id || f.receiver_id === u.id);
                    
                    let status: PerfilUsuario['statusAmizade'] = 'none';
                    if (relacao) {
                        if (relacao.status === 'accepted') status = 'accepted';
                        else if (relacao.sender_id === meuId) status = 'pending_sent';
                        else status = 'pending_received';
                    }

                    return { 
                        id: u.id, 
                        username: u.username, 
                        statusAmizade: status, 
                        idRelacao: relacao?.id 
                    };
                });

                setUsuarios(mapeados);
            }
        } catch (error) {
            console.log('Erro ao buscar utilizadores:', error);
        } finally {
            setCarregando(false);
        }
    }

    async function mandarPedido(idDestino: string) {
        if (!meuId) return;
        await supabase.from('friendships').insert([{ sender_id: meuId, receiver_id: idDestino, status: 'pending' }]);
        buscarUsuarios(pesquisa);
    }

    async function aceitarPedido(idRelacao: string) {
        await supabase.from('friendships').update({ status: 'accepted' }).eq('id', idRelacao);
        buscarUsuarios(pesquisa);
    }

    async function recusarPedido(idRelacao: string) {
        await supabase.from('friendships').delete().eq('id', idRelacao);
        buscarUsuarios(pesquisa);
    }

    useEffect(() => {
        if (!meuId) return;
        buscarUsuarios(pesquisa);

        const sub = supabase
            .channel('procura-viva')
            .on<any>('postgres_changes', { event: '*', schema: 'public', table: 'friendships' }, () => {
                buscarUsuarios(pesquisa);
            })
            .subscribe();

        return () => { supabase.removeChannel(sub); };
    }, [pesquisa, meuId]);

    return { pesquisa, setPesquisa, usuarios, carregando, mandarPedido, aceitarPedido, recusarPedido };
}
