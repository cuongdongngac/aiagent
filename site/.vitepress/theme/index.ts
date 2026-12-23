import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import Layout from './Layout.vue';
import Parallel from './components/Parallel.vue';
import FigRef from './components/FigRef.vue';
import CalloutBox from './components/CalloutBox.vue';
import SharedBlock from './components/SharedBlock.vue';
import ChapterNav from './components/ChapterNav.vue';
import LanguageToggle from './components/LanguageToggle.vue';
import PwaInstall from './components/PwaInstall.vue';
import './style.css';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('Parallel', Parallel);
    app.component('FigRef', FigRef);
    app.component('CalloutBox', CalloutBox);
    app.component('ClinicalBox', CalloutBox);
    app.component('SharedBlock', SharedBlock);
    app.component('ChapterNav', ChapterNav);
    app.component('LanguageToggle', LanguageToggle);
    app.component('PwaInstall', PwaInstall);
  },
} satisfies Theme;
