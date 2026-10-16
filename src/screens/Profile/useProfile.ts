import { useState, useEffect } from 'react';
import { supabase } from '../../services/supabase';

export function useProfile() {
    const [username, setUsername] = useState('A carregar...');
    const [loading, setLoading] = useState(true);

    async function carregarDadosPerfil() {
        try {
            setLoading(true);
            
            const { data: { user }, error: authError } = await supabase.auth.getUser();
            
            if (authError) throw authError;

            if (user) {

                const { data: profileData, error: profileError } = await supabase
                    .from('profiles')
                    .select('username')
                    .eq('id', user.id)
                    .single(); // Traz apenas um registo limpo

                if (profileError) throw profileError;

                if (profileData) {
                    setUsername(profileData.username);
                }
            }
        } catch (error) {
            console.log('Erro ao carregar dados do perfil:', error);
            setUsername('Utilizador');
        } finally {
            setLoading(false);
        }
    }

    // UseEffect server para ser a primeira coisa a fazer que neste caso e carregar os dados
    useEffect(() => {
        carregarDadosPerfil();
    }, []);

    return {
        username,
        loading
    };
}
