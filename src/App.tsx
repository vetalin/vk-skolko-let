import { useState, useEffect } from 'react';
import bridge from '@vkontakte/vk-bridge';
import { ConfigProvider, AppRoot, SplitLayout, SplitCol, View, Panel, PanelHeader, Button, Div, Text, Input } from '@vkontakte/vkui';
import '@vkontakte/vkui/dist/vkui.css';

function App() {
  const [y, setY] = useState('');
  const [age, setAge] = useState(0);
  const [view, setView] = useState<'home' | 'result'>('home');
  const [scheme, setScheme] = useState<'light'|'dark'>('light');

  useEffect(() => { bridge.send('VKWebAppInit'); bridge.subscribe((e) => { if (e.detail.type === 'VKWebAppUpdateConfig') setScheme(e.detail.data?.scheme === 'space_gray' ? 'dark' : 'light'); }); }, []);

  const calc = () => { const y2 = parseInt(y); if (!isNaN(y2)) { setAge(2026 - y2); setView('result'); }};

  return (
    <ConfigProvider colorScheme={scheme}>
      <AppRoot><SplitLayout><SplitCol><View activePanel={view}>
        <Panel id="home"><PanelHeader>Сколько лет</PanelHeader>
          <Div style={{ padding: '20px' }}>
            <Text style={{ fontSize: '64px', display: 'block', textAlign: 'center', marginBottom: '20px' }}>🎂</Text>
            <Text style={{ fontSize: '20px', fontWeight: 'bold', textAlign: 'center', marginBottom: '24px' }}>Сколько тебе лет?</Text>
            <Input placeholder="Год рождения" value={y} onChange={(e) => setY(e.target.value)} type="number" style={{ marginBottom: '24px' }} />
            <Button size="l" onClick={calc} stretched>Узнать</Button>
          </Div>
        </Panel>
        <Panel id="result"><PanelHeader>Результат</PanelHeader>
          <Div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <Text style={{ fontSize: '64px' }}>🎉</Text>
            <Text style={{ fontSize: '36px', fontWeight: 'bold', margin: '20px 0' }}>{age} лет!</Text>
            <Button size="l" onClick={() => setView('home')}>Ещё раз</Button>
          </Div>
        </Panel>
      </View></SplitCol></SplitLayout></AppRoot>
    </ConfigProvider>
  );
}
export default App;
