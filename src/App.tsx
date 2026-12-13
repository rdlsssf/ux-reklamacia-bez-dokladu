import { useState } from 'react';
import {
  Button,
  Card,
  Heading,
  Icon,
  Input,
  Notification,
  Radio,
  Tag,
  Text,
  Textarea,
} from './components/simple-design-system';

type Screen = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

const screenMeta: Record<Screen, { title: string; step?: string }> = {
  1: { title: 'Reklamácia' },
  2: { title: 'Produkt a dátum', step: 'Krok 1 z 4' },
  3: { title: 'Dôkaz o kúpe', step: 'Krok 2 z 4' },
  4: { title: 'Alternatívny dôkaz', step: 'Krok 2 z 4' },
  5: { title: 'Vada a fotografia', step: 'Krok 3 z 4' },
  6: { title: 'Zhrnutie', step: 'Krok 4 z 4' },
  7: { title: 'Reklamácia prijatá' },
  8: { title: 'Vada a fotografia – chyba', step: 'Krok 3 z 4' },
  9: { title: 'Vada a fotografia – nahraté', step: 'Krok 3 z 4' },
};

const backTargets: Record<Screen, Screen> = { 1: 1, 2: 1, 3: 2, 4: 3, 5: 4, 6: 9, 7: 6, 8: 5, 9: 5 };

function Header({ screen, onBack }: { screen: Screen; onBack: () => void }) {
  const meta = screenMeta[screen];
  return (
    <div className="app-header">
      <div className="app-header-row">
        <Button variant="secondary" iconOnly aria-label="Späť" onClick={onBack}>
          <Icon name="arrow-left" />
        </Button>
        <Heading level={2}>{meta.title}</Heading>
      </div>
      {meta.step && <Tag>{meta.step}</Tag>}
    </div>
  );
}

function ButtonBar({ children }: { children: React.ReactNode }) {
  return <div className="button-bar">{children}</div>;
}

function UploadCard({
  state = 'empty',
}: {
  state?: 'empty' | 'error' | 'success';
}) {
  return (
    <Card state={state === 'error' ? 'error' : 'default'} className="upload-card">
      <div className="upload-title">
        <span className={`upload-icon ${state === 'error' ? 'upload-icon-danger' : ''}`}>
          <Icon name={state === 'success' ? 'check-circle' : 'camera'} />
        </span>
        <div>
          <Heading level={3}>Fotografia vady</Heading>
          {state === 'empty' && <Text size="small" tone="subtle">JPG alebo PNG do 10 MB</Text>}
        </div>
        {state === 'success' && (
          <span className="thumbnail" aria-label="Ukážka fotografie">
            <Icon name="camera" size="small" />
          </span>
        )}
      </div>
      {state === 'error' && (
        <Notification variant="danger">
          Súbor IMG_2041.HEIC nemožno nahrať. Použite JPG alebo PNG do 10 MB.
        </Notification>
      )}
      {state === 'success' && <Notification variant="success">Nahraté: vada.jpg</Notification>}
    </Card>
  );
}

function DefectFields() {
  return <Textarea label="Opíšte vadu" defaultValue="Ľavé slúchadlo nehrá." rows={4} />;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>(1);
  const [receipt, setReceipt] = useState('Nemám blok');
  const [proof, setProof] = useState('Výpis z účtu');

  const go = (next: Screen) => {
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="prototype-stage">
      <div className="phone-frame">
        <div className="phone-status" aria-hidden="true">
          <Text size="small">9:41</Text>
          <div className="status-icons"><span /><span /><span /></div>
        </div>
        <Header screen={screen} onBack={() => go(backTargets[screen])} />
        <div className="screen-content" key={screen}>
          {screen === 1 && (
            <>
              <div className="intro">
                <Heading>Reklamácia tovaru</Heading>
                <Text>Reklamáciu môžete podať aj bez pokladničného bloku.</Text>
              </div>
              <Card>
                <Heading level={3}>Čo budete potrebovať</Heading>
                <div className="check-list">
                  {['Produkt', 'Dátum nákupu', 'Dôkaz o kúpe', 'Fotografia vady'].map((item) => (
                    <div className="check-item" key={item}>
                      <span className="check-icon"><Icon name="check" size="small" /></span>
                      <Text>{item}</Text>
                    </div>
                  ))}
                </div>
              </Card>
              <ButtonBar><Button onClick={() => go(2)}>Začať reklamáciu</Button></ButtonBar>
            </>
          )}

          {screen === 2 && (
            <>
              <div className="form-stack">
                <Input label="Produkt" defaultValue="Bezdrôtové slúchadlá XY-200" />
                <Input label="Dátum nákupu (približne)" defaultValue="03/2026" />
              </div>
              <ButtonBar>
                <Button variant="secondary" onClick={() => go(1)}>Späť</Button>
                <Button onClick={() => go(3)}>Ďalej</Button>
              </ButtonBar>
            </>
          )}

          {screen === 3 && (
            <>
              <div className="form-stack">
                <Text>Máte pokladničný blok?</Text>
                <div className="radio-list">
                  {['Áno, mám blok', 'Nemám blok'].map((item) => (
                    <Radio key={item} name="receipt" label={item} checked={receipt === item} onChange={() => setReceipt(item)} />
                  ))}
                </div>
              </div>
              <ButtonBar><Button onClick={() => go(4)}>Ďalej</Button></ButtonBar>
            </>
          )}

          {screen === 4 && (
            <>
              <div className="form-stack">
                <Text>Preukážte kúpu iným spôsobom. Vyberte jeden:</Text>
                <div className="radio-list">
                  {['Výpis z účtu', 'Potvrdenie platby kartou', 'E-mail s objednávkou', 'Vernostná karta'].map((item) => (
                    <Radio key={item} name="proof" label={item} checked={proof === item} onChange={() => setProof(item)} />
                  ))}
                </div>
                <Notification variant="success">Nahraté: vypis_marec.pdf</Notification>
              </div>
              <ButtonBar>
                <Button variant="secondary"><Icon name="file" size="small" />Nahrať súbor</Button>
                <Button onClick={() => go(5)}>Ďalej</Button>
              </ButtonBar>
            </>
          )}

          {screen === 5 && (
            <>
              <div className="form-stack">
                <DefectFields />
                <UploadCard />
                <Button variant="secondary" onClick={() => go(8)}>Nahrať fotografiu</Button>
                <Button variant="link" onClick={() => go(9)}>Nahrať správnu fotografiu</Button>
              </div>
            </>
          )}

          {screen === 8 && (
            <>
              <div className="form-stack">
                <DefectFields />
                <UploadCard state="error" />
                <Text size="small">Vaše vyplnené údaje zostali uložené.</Text>
              </div>
              <ButtonBar><Button onClick={() => go(9)}>Skúsiť znova</Button></ButtonBar>
            </>
          )}

          {screen === 9 && (
            <>
              <div className="form-stack">
                <DefectFields />
                <UploadCard state="success" />
              </div>
              <ButtonBar><Button onClick={() => go(6)}>Ďalej</Button></ButtonBar>
            </>
          )}

          {screen === 6 && (
            <>
              <Card className="summary-card">
                {[
                  ['Produkt', 'Bezdrôtové slúchadlá XY-200'],
                  ['Dátum', '03/2026'],
                  ['Dôkaz', 'Výpis z účtu'],
                  ['Vada', 'Ľavé slúchadlo nehrá, 1 fotografia'],
                ].map(([label, value]) => (
                  <div className="summary-row" key={label}>
                    <div>
                      <Text size="small" tone="subtle">{label}</Text>
                      <Text>{value}</Text>
                    </div>
                    <Button variant="link">Zmeniť</Button>
                  </div>
                ))}
              </Card>
              <ButtonBar><Button onClick={() => go(7)}>Odoslať reklamáciu</Button></ButtonBar>
            </>
          )}

          {screen === 7 && (
            <>
              <div className="success-hero">
                <span className="success-icon"><Icon name="check" size="large" /></span>
                <Heading>Reklamácia prijatá</Heading>
              </div>
              <Card className="result-card">
                <div>
                  <Text size="small" tone="subtle">Číslo reklamácie:</Text>
                  <Heading level={3}>R-2026-04817</Heading>
                </div>
                <div>
                  <Text size="small" tone="subtle">Lehota na vybavenie:</Text>
                  <Text>do 30 dní</Text>
                </div>
                <Text>O ďalšom postupe vás budeme informovať e-mailom.</Text>
              </Card>
              <ButtonBar><Button onClick={() => go(1)}>Hotovo</Button></ButtonBar>
            </>
          )}
        </div>
        <div className="home-indicator" aria-hidden="true" />
      </div>
    </main>
  );
}
