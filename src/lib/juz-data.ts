
import type { SurahInfo } from '@/lib/types';
import { surahs } from '@/lib/surah-data';

interface JuzInfo {
    juzNumber: number;
    surahs: {
        surah: SurahInfo;
        startAyah: number;
        endAyah: number;
    }[];
}

const surahForJuz = (surahNumber: number, startAyah: number, endAyah: number) => ({
    surah: surahs[surahNumber - 1],
    startAyah,
    endAyah
});

export const juz: JuzInfo[] = [
    {
        juzNumber: 1,
        surahs: [ surahForJuz(1, 1, 7), surahForJuz(2, 1, 141) ]
    },
    {
        juzNumber: 2,
        surahs: [ surahForJuz(2, 142, 252) ]
    },
    {
        juzNumber: 3,
        surahs: [ surahForJuz(2, 253, 286), surahForJuz(3, 1, 92) ]
    },
    {
        juzNumber: 4,
        surahs: [ surahForJuz(3, 93, 200), surahForJuz(4, 1, 23) ]
    },
    {
        juzNumber: 5,
        surahs: [ surahForJuz(4, 24, 147) ]
    },
    {
        juzNumber: 6,
        surahs: [ surahForJuz(4, 148, 176), surahForJuz(5, 1, 81) ]
    },
    {
        juzNumber: 7,
        surahs: [ surahForJuz(5, 82, 120), surahForJuz(6, 1, 110) ]
    },
    {
        juzNumber: 8,
        surahs: [ surahForJuz(6, 111, 165), surahForJuz(7, 1, 87) ]
    },
    {
        juzNumber: 9,
        surahs: [ surahForJuz(7, 88, 206), surahForJuz(8, 1, 40) ]
    },
    {
        juzNumber: 10,
        surahs: [ surahForJuz(8, 41, 75), surahForJuz(9, 1, 92) ]
    },
    {
        juzNumber: 11,
        surahs: [ surahForJuz(9, 93, 129), surahForJuz(10, 1, 109), surahForJuz(11, 1, 5) ]
    },
    {
        juzNumber: 12,
        surahs: [ surahForJuz(11, 6, 123), surahForJuz(12, 1, 52) ]
    },
    {
        juzNumber: 13,
        surahs: [ surahForJuz(12, 53, 111), surahForJuz(13, 1, 43), surahForJuz(14, 1, 52) ]
    },
    {
        juzNumber: 14,
        surahs: [ surahForJuz(15, 1, 99), surahForJuz(16, 1, 128) ]
    },
    {
        juzNumber: 15,
        surahs: [ surahForJuz(17, 1, 111), surahForJuz(18, 1, 74) ]
    },
    {
        juzNumber: 16,
        surahs: [ surahForJuz(18, 75, 110), surahForJuz(19, 1, 98), surahForJuz(20, 1, 135) ]
    },
    {
        juzNumber: 17,
        surahs: [ surahForJuz(21, 1, 112), surahForJuz(22, 1, 78) ]
    },
    {
        juzNumber: 18,
        surahs: [ surahForJuz(23, 1, 118), surahForJuz(24, 1, 64), surahForJuz(25, 1, 20) ]
    },
    {
        juzNumber: 19,
        surahs: [ surahForJuz(25, 21, 77), surahForJuz(26, 1, 227), surahForJuz(27, 1, 55) ]
    },
    {
        juzNumber: 20,
        surahs: [ surahForJuz(27, 56, 93), surahForJuz(28, 1, 88), surahForJuz(29, 1, 45) ]
    },
    {
        juzNumber: 21,
        surahs: [ surahForJuz(29, 46, 69), surahForJuz(30, 1, 60), surahForJuz(31, 1, 34), surahForJuz(32, 1, 30), surahForJuz(33, 1, 30) ]
    },
    {
        juzNumber: 22,
        surahs: [ surahForJuz(33, 31, 73), surahForJuz(34, 1, 54), surahForJuz(35, 1, 45), surahForJuz(36, 1, 27) ]
    },
    {
        juzNumber: 23,
        surahs: [ surahForJuz(36, 28, 83), surahForJuz(37, 1, 182), surahForJuz(38, 1, 88), surahForJuz(39, 1, 31) ]
    },
    {
        juzNumber: 24,
        surahs: [ surahForJuz(39, 32, 75), surahForJuz(40, 1, 85), surahForJuz(41, 1, 46) ]
    },
    {
        juzNumber: 25,
        surahs: [ surahForJuz(41, 47, 54), surahForJuz(42, 1, 53), surahForJuz(43, 1, 89), surahForJuz(44, 1, 59), surahForJuz(45, 1, 37) ]
    },
    {
        juzNumber: 26,
        surahs: [ surahForJuz(46, 1, 35), surahForJuz(47, 1, 38), surahForJuz(48, 1, 29), surahForJuz(49, 1, 18), surahForJuz(50, 1, 45), surahForJuz(51, 1, 30) ]
    },
    {
        juzNumber: 27,
        surahs: [ surahForJuz(51, 31, 60), surahForJuz(52, 1, 49), surahForJuz(53, 1, 62), surahForJuz(54, 1, 55), surahForJuz(55, 1, 78), surahForJuz(56, 1, 96), surahForJuz(57, 1, 29) ]
    },
    {
        juzNumber: 28,
        surahs: [ surahForJuz(58, 1, 22), surahForJuz(59, 1, 24), surahForJuz(60, 1, 13), surahForJuz(61, 1, 14), surahForJuz(62, 1, 11), surahForJuz(63, 1, 11), surahForJuz(64, 1, 18), surahForJuz(65, 1, 12), surahForJuz(66, 1, 12) ]
    },
    {
        juzNumber: 29,
        surahs: [ surahForJuz(67, 1, 30), surahForJuz(68, 1, 52), surahForJuz(69, 1, 52), surahForJuz(70, 1, 44), surahForJuz(71, 1, 28), surahForJuz(72, 1, 28), surahForJuz(73, 1, 20), surahForJuz(74, 1, 56), surahForJuz(75, 1, 40), surahForJuz(76, 1, 31), surahForJuz(77, 1, 50) ]
    },
    {
        juzNumber: 30,
        surahs: [
            surahForJuz(78, 1, 40), surahForJuz(79, 1, 46), surahForJuz(80, 1, 42), surahForJuz(81, 1, 29), surahForJuz(82, 1, 19),
            surahForJuz(83, 1, 36), surahForJuz(84, 1, 25), surahForJuz(85, 1, 22), surahForJuz(86, 1, 17), surahForJuz(87, 1, 19),
            surahForJuz(88, 1, 26), surahForJuz(89, 1, 30), surahForJuz(90, 1, 20), surahForJuz(91, 1, 15), surahForJuz(92, 1, 21),
            surahForJuz(93, 1, 11), surahForJuz(94, 1, 8), surahForJuz(95, 1, 8), surahForJuz(96, 1, 19), surahForJuz(97, 1, 5),
            surahForJuz(98, 1, 8), surahForJuz(99, 1, 8), surahForJuz(100, 1, 11), surahForJuz(101, 1, 11), surahForJuz(102, 1, 8),
            surahForJuz(103, 1, 3), surahForJuz(104, 1, 9), surahForJuz(105, 1, 5), surahForJuz(106, 1, 4), surahForJuz(107, 1, 7),
            surahForJuz(108, 1, 3), surahForJuz(109, 1, 6), surahForJuz(110, 1, 3), surahForJuz(111, 1, 5), surahForJuz(112, 1, 4),
            surahForJuz(113, 1, 5), surahForJuz(114, 1, 6)
        ]
    }
];
