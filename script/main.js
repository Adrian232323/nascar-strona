import { initNavbar } from './navigation.js';
import { initCounter } from './counter.js';
import PromotionSlider from './promotion-slider.js';
import { initFooterYear } from './footer.js';
import { initAnimations } from './animation.js';
import { initFaq } from './faq.js';



document.addEventListener('DOMContentLoaded', () => {
    
   
    
    if (document.getElementById('navbar')) {
        initNavbar();
    }
 initAnimations();
    if (document.getElementById('counter')) {
        initCounter();
    }
     if (document.getElementById('faq-section')) {
            initFaq();
        }
    const promoSlider = new PromotionSlider('.slider-wrapper');

     initFooterYear();
    });