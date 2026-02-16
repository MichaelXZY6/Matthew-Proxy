import { useState } from 'react';
import clsx from 'clsx';
import { useOptions } from '/src/utils/optionsContext';
import {
  privacyConfig,
  customizeConfig,
  browsingConfig,
  advancedConfig,
} from '/src/data/settings';
import ContainerItem from '/src/components/settings/components/ContainerItem';
import PanicDialog from '/src/components/PanicDialog';
import theme from '/src/styles/theming.module.css';
import LiquidGlass from '/src/components/LiquidGlass';

const tabs = [
  { id: 'privacy', label: 'Privacy' },
  { id: 'customize', label: 'Customize' },
  { id: 'browsing', label: 'Browsing' },
  { id: 'advanced', label: 'Advanced' },
];

const Settings = () => {
  const { options, updateOption } = useOptions();
  const [activeTab, setActiveTab] = useState('privacy');
  const [panicOpen, setPanicOpen] = useState(false);

  const openPanic = () => setPanicOpen(true);
  const closePanic = () => setPanicOpen(false);

  const configMap = {
    privacy: privacyConfig({ options, updateOption, openPanic }),
    customize: customizeConfig({ options, updateOption }),
    browsing: browsingConfig({ options, updateOption }),
    advanced: advancedConfig({ options, updateOption }),
  };

  const activeConfig = configMap[activeTab];

  return (
    <div
      className={clsx(
        'flex flex-col flex-1 gap-4 p-4 overflow-y-auto',
        theme[`theme-${options.theme || 'default'}`],
        theme.settingsStyle,
      )}
    >
      <h1 className="text-2xl font-bold">Settings</h1>

      <div className="flex gap-2 flex-wrap">
        {tabs.map((tab) => (
          <LiquidGlass
            key={tab.id}
            as="button"
            d={40}
            blur={0.05}
            sat={activeTab === tab.id ? 160 : 140}
            corner={12}
            className={clsx(
              'px-4 py-2 text-sm font-medium',
              activeTab === tab.id
                ? 'text-white'
                : 'text-gray-400',
            )}
            onClick={() => setActiveTab(tab.id)}
            style={activeTab === tab.id ? { background: 'var(--glass-hover-bg, rgba(255,255,255,0.06))' } : {}}
          >
            {tab.label}
          </LiquidGlass>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {Object.entries(activeConfig).map(([key, item]) => (
          <ContainerItem key={`${activeTab}-${key}`} item={item} theme={options.theme} />
        ))}
      </div>

      <PanicDialog open={panicOpen} onClose={closePanic} />
    </div>
  );
};

export default Settings;
