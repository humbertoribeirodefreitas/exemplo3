import React, { useState, useEffect } from 'react';

const LOCAL_STORAGE_KEY = 'admin_panel_content';

const AdminPanel = () => {
  const [show, setShow] = useState(false);
  const [titulo, setTitulo] = useState('Humberto Ribeiro de Freitas');
  const [descricao, setDescricao] = useState('Especialista em desenvolvimento de sistemas e soluções tecnológicas sob demanda. Foco em criar aplicações robustas, lojas virtuais e sistemas personalizados com excelência técnica e atendimento 100% home office.');
  const [avatar, setAvatar] = useState<string | null>(null);

  useEffect(() => {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (data) {
      const { titulo, descricao, avatar } = JSON.parse(data);
      setTitulo(titulo);
      setDescricao(descricao);
      setAvatar(avatar);
    }
  }, []);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setAvatar(ev.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({ titulo, descricao, avatar }));
    alert('Informações salvas! Atualize a página para ver as alterações.');
  };

  return (
    <></>
  );
};

export default AdminPanel; 