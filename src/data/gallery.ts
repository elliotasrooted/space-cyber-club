import { gallery as rozibakievaGallery } from './club'
import kaliExterior from '../assets/branch-kali-exterior.png'
import kaliHallOne from '../assets/branch-kali-hall-1.png'
import kaliHallTwo from '../assets/branch-kali-hall-2.png'
import microdistrictExterior from '../assets/branch-20-exterior.png'
import microdistrictHallOne from '../assets/branch-20-row-1.png'
import microdistrictHallTwo from '../assets/branch-20-row-2.png'
import microdistrictHallThree from '../assets/branch-20-row-3.png'

export type ClubPhoto = { src: string; alt: string }

export const branchGalleries: Record<string, ClubPhoto[]> = {
  rozibakieva: rozibakievaGallery,
  'kali-nadyrova': [
    { src: kaliHallOne, alt: 'Игровой зал филиала на улице Кали Надырова' },
    { src: kaliHallTwo, alt: 'Игровые компьютеры и кресла в филиале на Кали Надырова' },
    { src: kaliExterior, alt: 'Фасад здания с входом в Cyber Arena на Кали Надырова' },
  ],
  'microdistrict-20': [
    { src: microdistrictHallOne, alt: 'Игровой ряд и кресла в филиале 20-го микрорайона' },
    { src: microdistrictHallTwo, alt: 'Игровые компьютеры в филиале 20-го микрорайона' },
    { src: microdistrictHallThree, alt: 'Игровое место с монитором и клавиатурой в филиале 20-го микрорайона' },
    { src: microdistrictExterior, alt: 'Вход в филиал компьютерного клуба в 20-м микрорайоне' },
  ],
}
