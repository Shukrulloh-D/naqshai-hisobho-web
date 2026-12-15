import { LANGUAGE_HTML_CODE } from '@/shared/i18n'
import { DEFAULT_PREFERENCES, STORAGE_KEY } from '../model/schema'

/**
 * Скрипт в <head>, выполняется до первой отрисовки: ставит тему и размер шрифта
 * из localStorage, чтобы страница не «мигала» светлой темой.
 * Если язык не таджикский (на нем отрендерен HTML), страница скрывается до гидратации,
 * чтобы не мелькал чужой язык; страховочный таймер покажет ее в любом случае.
 */
export const PREFERENCES_BOOT_SCRIPT = `(function(){
var h=document.documentElement,p={};
try{p=JSON.parse(localStorage.getItem(${JSON.stringify(STORAGE_KEY)})||'{}')||{}}catch(e){}
if(p.theme==='light'||p.theme==='dark')h.dataset.theme=p.theme;
if(p.textSize==='large'||p.textSize==='largest')h.dataset.textSize=p.textSize;
var codes=${JSON.stringify(LANGUAGE_HTML_CODE)};
if(p.language&&p.language!==${JSON.stringify(DEFAULT_PREFERENCES.language)}&&codes[p.language]){
h.lang=codes[p.language];h.dataset.hydrating='';
setTimeout(function(){delete h.dataset.hydrating},3000);}
})()`
