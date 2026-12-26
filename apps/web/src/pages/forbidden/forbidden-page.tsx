import { Button, Card, CardContent, CardHeader, CardTitle } from '../../shared/ui';
import { useNavigate } from 'react-router-dom';

export const ForbiddenPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: 400, margin: '100px auto' }}>
      <Card>
        <CardHeader>
          <CardTitle>Доступ запрещен</CardTitle>
        </CardHeader>
        <CardContent>
          <p>У вас нет прав для просмотра этой страницы.</p>
          <Button onClick={() => navigate('/dashboard')}>На главную</Button>
        </CardContent>
      </Card>
    </div>
  );
};
