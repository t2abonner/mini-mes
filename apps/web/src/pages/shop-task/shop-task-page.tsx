import { useParams } from 'react-router-dom';

export const ShopTaskPage = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div style={{ padding: 24 }}>
      <h1>Цеховое задание</h1>
      <p>ID задания: {id}</p>
    </div>
  );
};
