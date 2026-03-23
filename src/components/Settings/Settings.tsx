import React from 'react';
import { Settings as SettingsIcon, Shield, Palette, AppWindow, FileText, ToggleLeft, Database, Download, Upload, Save, Image as ImageIcon } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { cn } from '../../lib/utils';
import * as Constants from '../../constants';

const Settings: React.FC = () => {
  const {
    isDarkMode,
    distributorName,
    distributorDescription,
    distributorLabel,
    distributorIcon,
    distributorColor,
    distributorLogo,
    distributorLogoBlend,
    appName,
    appIcon,
    lowStockThreshold,
    warrantyTerm,
    enableServices,
    saveSetting,
    showNotification,
    handleExportData,
    handleImportData
  } = useApp();

  const handleSave = async (key: string, value: any) => {
    // In our simplified AppContext, we'd need setters for these
    // For now, let's assume we call saveSetting which handles the API
    await saveSetting(key, String(value));
    showNotification(`Configuração ${key} salva!`);
  };

  const onImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        handleImportData(data);
      } catch (err) {
        showNotification('Erro ao ler arquivo de backup', 'error');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500">
          <SettingsIcon size={20} />
        </div>
        <div>
          <h2 className="text-xl font-bold uppercase tracking-tight">Configurações</h2>
          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Personalize sua experiência</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Identity Section */}
        <div className={cn(
          "p-5 rounded-xl border space-y-6",
          isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-200 shadow-sm"
        )}>
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
            <Shield size={12} /> Identidade Visual
          </h3>
          
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-zinc-500">Nome da Empresa</label>
              <input
                defaultValue={distributorName}
                onBlur={(e) => handleSave('distributorName', e.target.value)}
                className={cn(
                  "w-full px-4 py-2 rounded-lg border outline-none transition-all text-xs",
                  isDarkMode ? "bg-zinc-800 border-zinc-700 text-white" : "bg-zinc-50 border-zinc-200 text-zinc-900"
                )}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-zinc-500">Descrição / Slogan</label>
              <input
                defaultValue={distributorDescription}
                onBlur={(e) => handleSave('distributorDescription', e.target.value)}
                className={cn(
                  "w-full px-4 py-2 rounded-lg border outline-none transition-all text-xs",
                  isDarkMode ? "bg-zinc-800 border-zinc-700 text-white" : "bg-zinc-50 border-zinc-200 text-zinc-900"
                )}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase text-zinc-500">Cor Principal</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    defaultValue={distributorColor}
                    onChange={(e) => handleSave('distributorColor', e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer overflow-hidden border-none"
                  />
                  <input
                    defaultValue={distributorColor}
                    onBlur={(e) => handleSave('distributorColor', e.target.value)}
                    className={cn(
                      "flex-1 px-3 py-1.5 rounded-lg border outline-none text-xs font-mono uppercase",
                      isDarkMode ? "bg-zinc-800 border-zinc-700 text-white" : "bg-zinc-50 border-zinc-200 text-zinc-900"
                    )}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase text-zinc-500">Ícone</label>
                <select
                  defaultValue={distributorIcon}
                  onChange={(e) => handleSave('distributorIcon', e.target.value)}
                  className={cn(
                    "w-full px-3 py-2 rounded-lg border outline-none text-xs",
                    isDarkMode ? "bg-zinc-800 border-zinc-700 text-white" : "bg-zinc-50 border-zinc-200 text-zinc-900"
                  )}
                >
                  {Constants.AVAILABLE_ICONS.map(icon => (
                    <option key={icon.name} value={icon.name}>{icon.name}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-500/10">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase text-zinc-500">Logo (URL PNG/SVG)</label>
                <input
                  defaultValue={distributorLogo || ''}
                  placeholder="https://exemplo.com/logo.png"
                  onBlur={(e) => handleSave('distributorLogo', e.target.value)}
                  className={cn(
                    "w-full px-4 py-2 rounded-lg border outline-none transition-all text-xs",
                    isDarkMode ? "bg-zinc-800 border-zinc-700 text-white" : "bg-zinc-50 border-zinc-200 text-zinc-900"
                  )}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase text-zinc-500">Logo Blend Mode</label>
                <select
                  defaultValue={distributorLogoBlend}
                  onChange={(e) => handleSave('distributorLogoBlend', e.target.value)}
                  className={cn(
                    "w-full px-3 py-2 rounded-lg border outline-none text-xs",
                    isDarkMode ? "bg-zinc-800 border-zinc-700 text-white" : "bg-zinc-50 border-zinc-200 text-zinc-900"
                  )}
                >
                  <option value="normal">Normal</option>
                  <option value="multiply">Multiply (Escuro)</option>
                  <option value="screen">Screen (Claro)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* App Identity */}
        <div className={cn(
          "p-5 rounded-xl border space-y-6",
          isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-200 shadow-sm"
        )}>
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
            <AppWindow size={12} /> Identidade do Sistema
          </h3>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-zinc-500">Nome do App</label>
              <input
                defaultValue={appName}
                onBlur={(e) => handleSave('appName', e.target.value)}
                className={cn(
                  "w-full px-4 py-2 rounded-lg border outline-none transition-all text-xs",
                  isDarkMode ? "bg-zinc-800 border-zinc-700 text-white" : "bg-zinc-50 border-zinc-200 text-zinc-900"
                )}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-zinc-500">Ícone do App</label>
              <select
                defaultValue={appIcon}
                onChange={(e) => handleSave('appIcon', e.target.value)}
                className={cn(
                  "w-full px-3 py-2 rounded-lg border outline-none text-xs",
                  isDarkMode ? "bg-zinc-800 border-zinc-700 text-white" : "bg-zinc-50 border-zinc-200 text-zinc-900"
                )}
              >
                {Constants.AVAILABLE_ICONS.map(icon => (
                  <option key={icon.name} value={icon.name}>{icon.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* System Behavior */}
        <div className={cn(
          "p-5 rounded-xl border space-y-6",
          isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-200 shadow-sm"
        )}>
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
            <ToggleLeft size={12} /> Comportamento do Sistema
          </h3>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-zinc-500">Alerta de Estoque Baixo (Quantidade)</label>
              <input
                type="number"
                defaultValue={lowStockThreshold}
                onBlur={(e) => handleSave('lowStockThreshold', e.target.value)}
                className={cn(
                  "w-full px-4 py-2 rounded-lg border outline-none transition-all text-xs",
                  isDarkMode ? "bg-zinc-900 border-zinc-800 text-white" : "bg-zinc-50 border-zinc-200 text-zinc-900"
                )}
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <Shield size={16} />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest">Módulo de Serviços</div>
                  <div className="text-[9px] text-zinc-500 uppercase font-medium">Habilitar Ordens de Serviço</div>
                </div>
              </div>
              <input
                type="checkbox"
                defaultChecked={enableServices}
                onChange={(e) => handleSave('enableServices', e.target.checked)}
                className="w-5 h-5 accent-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-zinc-500">Termo de Garantia Padrão</label>
              <textarea
                defaultValue={warrantyTerm}
                onBlur={(e) => handleSave('warrantyTerm', e.target.value)}
                rows={4}
                className={cn(
                  "w-full px-4 py-2 rounded-lg border outline-none transition-all text-xs resize-none leading-relaxed",
                  isDarkMode ? "bg-zinc-800 border-zinc-700 text-white" : "bg-zinc-50 border-zinc-200 text-zinc-900"
                )}
              />
            </div>
          </div>
        </div>

        {/* Database & Backup Section */}
        <div className={cn(
          "p-5 rounded-xl border space-y-6 md:col-span-2",
          isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-200 shadow-sm"
        )}>
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
            <Database size={12} /> Manutenção e Backup
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 flex items-center gap-4">
              <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center text-amber-500">
                <Download size={18} />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest">Exportar Backup</div>
                <div className="text-[9px] text-zinc-500 uppercase font-medium mb-2">Baixar dados em JSON</div>
                <button
                  onClick={handleExportData}
                  className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-black text-[10px] font-bold uppercase rounded-md transition-all"
                >
                  Download
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10 flex items-center gap-4 relative">
              <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-500">
                <Upload size={18} />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest">Restaurar Dados</div>
                <div className="text-[9px] text-zinc-500 uppercase font-medium mb-2">Carregar arquivo JSON</div>
                <label className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-black text-[10px] font-bold uppercase rounded-md transition-all cursor-pointer">
                  Importar
                  <input type="file" accept=".json" onChange={onImport} className="hidden" />
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
