import { useState, useEffect } from 'react';
import { supabase } from '../../services/supabase';

export function useProfile() {
    const [username, setUsername] = useState('A carregar...');
    const [totalAmizades, setTotalAmizades] = useState(0); // Armazena o número real de amizades dinâmicas
    const [loading, setLoading] = useState(true);

    async function carregarDadosPerfil() {
        try {
            setLoading(true);
            
            const { data: { user }, error: authError } = await supabase.auth.getUser();
            if (authError) throw authError;

            if (user) {
                // 1. Carrega o Username real do utilizador logado
                const { data: profileData, error: profileError } = await supabase
                    .from('profiles')
                    .select('username')
                    .eq('id', user.id)
                    .single();

                if (profileError) throw profileError;
                if (profileData) setUsername(profileData.username);

                // 2. CONTAGEM DE AMIZADES: Puxa o total de linhas aceites onde o utilizador participa
                const { count, error: countError } = await supabase
                    .from('friendships')
                    .select('*', { count: 'exact', head: true }) // head: true faz a contagem veloz sem puxar dados pesados
                    .eq('status', 'accepted')
                    .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`);

                if (countError) throw countError;
                setTotalAmizades(count || 0);
            }
        } catch (error) {
            console.log('Erro ao carregar dados do perfil:', error);
            setUsername('Utilizador');
        } finally {
            setLoading(false);
        }
    }

    // ⚡ 3. ESCUTA EM TEMPO REAL CORRIGIDA (Ordem dos gatilhos blindada para produção)
    useEffect(() => {
        let sub: any;

        async function iniciarRealtime() {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            // 🟢 CORRIGIDO: Criamos o canal, registamos o ouvinte .on() e SÓ DEPOIS ligamos o .subscribe()!
            sub = supabase
                .channel('perfil-amizades-vivas')
                .on<any>(
                    'postgres_changes',
                    { event: '*', schema: 'public', table: 'friendships' },
                    () => {
                        // Sempre que houver alterações na tabela de amizades, refaz as contas sozinho
                        carregarDadosPerfil();
                    }
                )
                .subscribe(); // 👈 O subscribe fica obrigatoriamente e bem trancado no fim!
        }

        carregarDadosPerfil();
        iniciarRealtime();

        // Limpeza cirúrgica para não estoirar a RAM nem gastar bateria em background
        return () => {
            if (sub) supabase.removeChannel(sub);
        };
    }, []);

    return {
        username,
        totalAmizades, // Devolve o número real calculado para o ecrã desenhar
        loading
    };
}
