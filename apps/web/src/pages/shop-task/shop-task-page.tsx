import { useParams } from 'react-router-dom';

export const ShopTaskPage = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <h1 style={{ margin: 0 }}>Цеховое задание</h1>
      <p style={{ margin: 0 }}>ID задания: {id}</p>
    </div>
  );
};
