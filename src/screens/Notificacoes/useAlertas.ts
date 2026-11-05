import { useState, useEffect } from 'react';
import { supabase } from '../../services/supabase';

export interface AlertaPedido {
    id: string;
    sender_id: string;
    username: string;
}

export function useAlertas() {
    const [pedidos, setPedidos] = useState<AlertaPedido[]>([]);
    const [carregando, setCarregando] = useState(false);
    const [meuId, setMeuId] = useState<string | null>(null);

    useEffect(() => {
        async function obterMeuId() {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) setMeuId(user.id);
        }
        obterMeuId();
    }, []);

    async function carregarAlertas() {
        if (!meuId) return;
        setCarregando(true);
        try {
            const { data, error } = await supabase
                .from('friendships')
                .select(`id, sender_id, profiles:sender_id ( username )`)
                .eq('receiver_id', meuId)
                .eq('status', 'pending');

            if (error) throw error;

            if (data) {
                const formatados = data.map((item: any) => ({
                    id: item.id,
                    sender_id: item.sender_id,
                    username: item.profiles?.username || 'Utilizador PartyFy',
                }));
                setPedidos(formatados);
            }
        } catch (error) {
            console.log('Erro ao carregar alertas:', error);
        } finally {
            setCarregando(false);
        }
    }

    async function aceitarAmizade(idFriendship: string) {
        await supabase.from('friendships').update({ status: 'accepted' }).eq('id', idFriendship);
        setPedidos(prev => prev.filter(p => p.id !== idFriendship));
    }

    async function recusarAmizade(idFriendship: string) {
        await supabase.from('friendships').delete().eq('id', idFriendship);
        setPedidos(prev => prev.filter(p => p.id !== idFriendship));
    }

    useEffect(() => {
        if (!meuId) return;
        carregarAlertas();

        const sub = supabase
            .channel('alertas-vivos')
            .on<any>('postgres_changes', { event: '*', schema: 'public', table: 'friendships' }, () => {
                carregarAlertas();
            })
            .subscribe();

        return () => { supabase.removeChannel(sub); };
    }, [meuId]);

    return { pedidos, carregando, aceitarAmizade, recusarAmizade };
}
