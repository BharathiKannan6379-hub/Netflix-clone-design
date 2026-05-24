import { Profile, Movie, FAQItem } from "./types";

export const PROFILES: Profile[] = [
  {
    id: "alex",
    name: "Alex",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwbSCkyK9y1s5clV_SVjzV5tMcyxZkdvhdParFdVmv-Gt38bDSyBQs2B13riSr3dSCJIBGQKMWRjLjbHTB3Yjcxg1tiDR0kOG-hhqjKzGhY7QBH5y_v4KYr-NO-XC-lW-cUPdjHcafTWrix256_7SZM6c-2Biig5Gl3BdERQYdbqTcY-HC_QTI5r_PMnAa73pWlIMJzclycYG2uN0pzxjzqDznaYyWizPhldB6TOFgfaqrtL1bkJB523PfX-is_cETQQIBzhLdcNAh"
  },
  {
    id: "sarah",
    name: "Sarah",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuApobA6VwEpIEyCkNMN8Ykoqm_Zs8sflC3PTD-epIyc-7YGVWbS0YoXfp4I2BUHfQRlrz678QXshO8I1i1aPfFJlCtpKgiWLuu1-N5J-vhcbVrlNt_TD5Iy-IErSs_EjgtFI6zAxh5AChu3vrENkz2KWIDPTsWwi_k3YKS7C_TWS3CQPrZ5hgi-ZMjSH_o2OZxQsCHcvV8gGGj4Nz39_GHQYBiX-s9QshY4RtuJQ-9FYzmqSNXqQuKC1VTN7PeQwsk7YdsE4UpkuwWX"
  },
  {
    id: "jamie",
    name: "Jamie",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpwMPtOvYX1Nf9R_aQVd-gdfknlwc60lY6pRbmNUEyDlez9rgyacxfCK9PP-ECT6ozPuS3ptU1IuRXtZbRRcs4c6aZldKAxMkpO3pYT-qJVpi9HmgLLZEY6kFGDeW9JKO-xIqYYbWfZ2c420F2bxAXTUMn_XtbjawMYfmMz9SsRWXy9NFpmiQmI-Z7KuplS3UG3pd_7JiAuidT-8BdM08AMcSvg3d5qzNvGAWkxPbh3i68RxSTZ7iCaa9chDI7sEMPRtY2og-ySJtl"
  },
  {
    id: "kids",
    name: "Kids",
    avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYU3dfOLoexhVeoPmZXl-76ucDOeilg5a7EWeLRAO1LYQusPXOUZPu1ZN4W996jX5XZLadyOujPsZ85HKMx3z98GbUj9tPFsskk94ATEpNSh6XkDk5JPZexLhkPLlKQfiMWXdfap2KE67syqeZiidfcEMTdsw9bF8Y8PpAWwnTwuoK6TOT3YiQDXO9NJrmjGfzAOy5bWaWSmij5HGL3j5-Dj2F0CUBJGSilNa80sefabKvOBp9zFMnFb0UNNz-9ZID2TGM8opYIzs4"
  }
];

export const HERO_SHOW: Movie = {
  id: "shadowfall",
  title: "Shadowfall Chronicles",
  description: "In a world where light is a currency and darkness is the law, one rogue archivist discovers a secret that could collapse the cosmic hierarchy. Experience the epic journey of the last Shadow Weaver.",
  isSeries: true,
  bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBsUymGM6tiYgHsfneuCCz8xcAlXPJYZG1pNkRuf83HxozzPmQYwiqiDuI9aK8J7sDsJJHvBJd0CyH35oOb56s9WDsOoPS0hHOL4CE-TMOaICy4y20C9Y9cHEieBFlTYPleZXQKsizdMSio2MrggFwvAEEC2763od9mOB4gVWg3myYAyRPnMzBBOS-2uWiWtyyEksT4kZ6laHkeh3T5XdiDGHI3IhufMrqN8xoTBURZ4VRrSaFrI-Yq5MnWT1B8sOSu-jhCyvuVP463",
  posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBsUymGM6tiYgHsfneuCCz8xcAlXPJYZG1pNkRuf83HxozzPmQYwiqiDuI9aK8J7sDsJJHvBJd0CyH35oOb56s9WDsOoPS0hHOL4CE-TMOaICy4y20C9Y9cHEieBFlTYPleZXQKsizdMSio2MrggFwvAEEC2763od9mOB4gVWg3myYAyRPnMzBBOS-2uWiWtyyEksT4kZ6laHkeh3T5XdiDGHI3IhufMrqN8xoTBURZ4VRrSaFrI-Yq5MnWT1B8sOSu-jhCyvuVP463",
  genres: ["Epic Fantasy", "Sci-Fi", "Mystery"],
  cast: ["Toby Stephens", "Adjoa Andoh", "Clara Rugaard"],
  matchScore: 99,
  year: 2025,
  maturityRating: "TV-MA",
  duration: "1 Season"
};

export const MIDNIGHT_PROTOCOL: Movie = {
  id: "midnight-protocol",
  title: "Midnight Protocol",
  description: "In a world where digital shadows rule the night, a disgraced hacker must infiltrate a sentient mainframe to clear his sister's name before the final override begins. A pulse-pounding race against time and code.",
  isSeries: false,
  bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuClEHXH3TTMnRL5_vzA7Ommz8MDU-yilGGDqF21p2i-q1dFkw0DTem5FqBMABLi7T52JHBBpGeE36nqClAHfH56SHzBN-1rnXSiiMUXYlgmkZfs0jO4u_10DLV8T0px8Rv-RdksV0jtscbGYv1oyB_fztlXpIf5ZytxC0vBwJPuc18ADjH7QxIJhCEZFYWYUAYRnoGo_Yiip6mUI9InOlpH3Evo7iVbBibYJ3sfWs0zLufjJZv1Jlt5vytHNBR1cqQZr6r_v5pjX-pR",
  posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuClEHXH3TTMnRL5_vzA7Ommz8MDU-yilGGDqF21p2i-q1dFkw0DTem5FqBMABLi7T52JHBBpGeE36nqClAHfH56SHzBN-1rnXSiiMUXYlgmkZfs0jO4u_10DLV8T0px8Rv-RdksV0jtscbGYv1oyB_fztlXpIf5ZytxC0vBwJPuc18ADjH7QxIJhCEZFYWYUAYRnoGo_Yiip6mUI9InOlpH3Evo7iVbBibYJ3sfWs0zLufjJZv1Jlt5vytHNBR1cqQZr6r_v5pjX-pR",
  matchScore: 98,
  year: 2024,
  maturityRating: "TV-MA",
  duration: "2h 14m",
  resolution: "Ultra HD 4K",
  cast: ["Marcus Chen", "Elena Rodriguez", "Sarah Jenkins", "David Thorne", "Mikael Sorensen"],
  director: "Klaus Vanhoutte",
  writers: ["Lena Parks", "Julian Gray"],
  genres: ["Cyberpunk Thriller", "Sci-Fi", "Heist Movie", "Noir"],
  maturityDescription: "Recommended for mature audiences. Graphic violence, strong language, substance use."
};

export const TRENDING_NOW: Movie[] = [
  {
    id: "neon-tokyo",
    title: "Midnight Protocol", // We can make this correspond to Midnight Protocol or separate items! Let's make this first card Midnight Protocol so clicking it displays Detail View!
    description: "In a world where digital shadows rule the night, a disgraced hacker must infiltrate a sentient mainframe to clear his sister's name before the final override begins.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuClEHXH3TTMnRL5_vzA7Ommz8MDU-yilGGDqF21p2i-q1dFkw0DTem5FqBMABLi7T52JHBBpGeE36nqClAHfH56SHzBN-1rnXSiiMUXYlgmkZfs0jO4u_10DLV8T0px8Rv-RdksV0jtscbGYv1oyB_fztlXpIf5ZytxC0vBwJPuc18ADjH7QxIJhCEZFYWYUAYRnoGo_Yiip6mUI9InOlpH3Evo7iVbBibYJ3sfWs0zLufjJZv1Jlt5vytHNBR1cqQZr6r_v5pjX-pR",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGx6GIu_rSrWrC-Ca2aA_-o_ZHpyr9ZKr6me0-wnM1oo98LXf_kuRPU9JaCp60kuGsDiB9zOxMnNyjltJzXJmh32iM6Kj8AcOVzngEEAAKlgPee0SBxsxO-aPl0C5xq3tkEtRqrzclDO3CEV4mqZq05VQmULTz2Rr54Hm2sPI8r_-wrOHAnLNCblOxbO2wsL6ax-XSFq0mDnoX4yMQiWFo8dPkHKzM4fZZa-h8v9XixLN6-Wx1ISWOKyL5H_lckVm0Kz2KAbtAq4w8",
    matchScore: 98,
    year: 2024,
    maturityRating: "TV-MA",
    duration: "2h 14m",
    resolution: "Ultra HD 4K"
  },
  {
    id: "twin-suns",
    title: "Red Sands",
    description: "A breathtaking landscape of an alien planet with two suns setting over a crimson desert. Giant crystalline structures jut out of the desert soil in a fight for survival.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYm5Sl-6YJXthp-bEk3uZ_um123i-xVBlPX4RueX4wbzkYfRYMDNvaZzGdT9OgWDN2pSk1ozMFCao9e3FD_2b6mLLHzRtuvfcqTYGHbBxLP5xYkFABf02KtTvvas088Y9nY0cKHFwqGrnuT2SIvPM0xbjCpYWgIeKs-FnlGgJpx-jBJYf0UJjAl1ivSAWdFt2ybloOQsiC-AK4x5vYHRK_FYRiLbO47NuQ7rDhdylYJ2UbQLzqg0Ydv3XHmA_mU0FvIM_d76-qwQCn",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYm5Sl-6YJXthp-bEk3uZ_um123i-xVBlPX4RueX4wbzkYfRYMDNvaZzGdT9OgWDN2pSk1ozMFCao9e3FD_2b6mLLHzRtuvfcqTYGHbBxLP5xYkFABf02KtTvvas088Y9nY0cKHFwqGrnuT2SIvPM0xbjCpYWgIeKs-FnlGgJpx-jBJYf0UJjAl1ivSAWdFt2ybloOQsiC-AK4x5vYHRK_FYRiLbO47NuQ7rDhdylYJ2UbQLzqg0Ydv3XHmA_mU0FvIM_d76-qwQCn",
    matchScore: 95,
    year: 2024,
    maturityRating: "PG-13",
    duration: "1h 56m"
  },
  {
    id: "submarine-bridge",
    title: "Steel Depths",
    description: "A high-tech submarine bridge undergoes dramatic crisis when sparks flare from damaged wiring panels.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBsxt_hAPk_FQ6Pj7RCjDuXtxyqDNmPcT-reIeZ7VxSsUdbA4bYwv6fBlX8QWRNfqkLkHV8vNtuMlx_W5mD9Dr2s38ppNxKpQfdaubHjybgtPrDbqArt93E3xd1DmyE6MKfxyg6TjstRcWzxlUFHxPKjiReO1t6Iuwr9mXKaIk0nhQjdU656ObMmxTkOMCbcb0MJ0hIpoCnG1dGBUOvNsy5UxTSWcsuMRttvVV2_IljAA7bbh-_wVXaS9s7G51vQS53GjOsiQQk20lM",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBsxt_hAPk_FQ6Pj7RCjDuXtxyqDNmPcT-reIeZ7VxSsUdbA4bYwv6fBlX8QWRNfqkLkHV8vNtuMlx_W5mD9Dr2s38ppNxKpQfdaubHjybgtPrDbqArt93E3xd1DmyE6MKfxyg6TjstRcWzxlUFHxPKjiReO1t6Iuwr9mXKaIk0nhQjdU656ObMmxTkOMCbcb0MJ0hIpoCnG1dGBUOvNsy5UxTSWcsuMRttvVV2_IljAA7bbh-_wVXaS9s7G51vQS53GjOsiQQk20lM",
    matchScore: 92,
    year: 2023,
    maturityRating: "PG-13",
    duration: "2h 08m"
  },
  {
    id: "jungle-ruins",
    title: "Golden Canopy",
    description: "Sunlight breaks through tropical moss in a hidden, mysterious ancient ruin deep in the Amazon.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0k8zfundYDeX7JmQWcFPzXn1FsTSMg9zwqL69GgvVBceeRHXgnmoiX8uxY-l00pT35qpubfbm2VRwN0KNOvQwrORkyprST7xX3uHfvUFDlMQckor-6xkSwMe8yJhme-dqjZJ2hZS3ZqE0IZ21urrUNR7qqgUKd1OHXI6QCcN4SewvDm76uOEIKrlxzJjwhuHUVfGcRFDq8nONAWlkToM6-ouJL5BCBd5Qb4WbRZ63BG8AwpsocwhTcT5vaVepJcvPfXxNT-2lDmw8",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0k8zfundYDeX7JmQWcFPzXn1FsTSMg9zwqL69GgvVBceeRHXgnmoiX8uxY-l00pT35qpubfbm2VRwN0KNOvQwrORkyprST7xX3uHfvUFDlMQckor-6xkSwMe8yJhme-dqjZJ2hZS3ZqE0IZ21urrUNR7qqgUKd1OHXI6QCcN4SewvDm76uOEIKrlxzJjwhuHUVfGcRFDq8nONAWlkToM6-ouJL5BCBd5Qb4WbRZ63BG8AwpsocwhTcT5vaVepJcvPfXxNT-2lDmw8",
    matchScore: 89,
    year: 2025,
    maturityRating: "PG",
    duration: "1h 44m"
  },
  {
    id: "earth-orbit",
    title: "Luminous Orb",
    description: "A stunning view of Earth from low orbit, showing global glowing city configurations.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAP3e89jQH89LioZazUo3id_uiONEbokzKYRF5qnIIgyXDXcnCgnYFZ-S7ThDccSmSQ-hUncVreHOX1vwqDRx47s_NZb5ertp4s6fAr_fX1zRPgmSoMAcCeUDaKpOjZadx0jzOs2TFdWN3m1TubgmfQBcsh_9jr-LqrfajJkB_uzVu0dkKWfJzFnheSjN45DtZlC7GLybhSAzFk1ZYH0ScvDIqvwtPFZK6PjicnHFmgGBV3NCxaYh_zJuKb5Em_FN4O_O8CMockSaNE",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAP3e89jQH89LioZazUo3id_uiONEbokzKYRF5qnIIgyXDXcnCgnYFZ-S7ThDccSmSQ-hUncVreHOX1vwqDRx47s_NZb5ertp4s6fAr_fX1zRPgmSoMAcCeUDaKpOjZadx0jzOs2TFdWN3m1TubgmfQBcsh_9jr-LqrfajJkB_uzVu0dkKWfJzFnheSjN45DtZlC7GLybhSAzFk1ZYH0ScvDIqvwtPFZK6PjicnHFmgGBV3NCxaYh_zJuKb5Em_FN4O_O8CMockSaNE",
    matchScore: 94,
    year: 2024,
    maturityRating: "G",
    duration: "1h 38m"
  },
  {
    id: "old-library",
    title: "Shadow Archivist",
    description: "Mysterious scholarly records stored for centuries inside leather bindings waiting for decode.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9A3nbMLLWeDNFmV9hGpZOndtqvdPTpQQrbIPDW0GCgKPG52Dc6f695Zh0RBlximq3asRkdyb2uNilTf3Zn1P-8Lf0nxh5ReyPeV-kttNucOQfKswsg1_ApHAkepLB2uZn3CBJfT2b4TubrUn3ZxjqAOqJciNkAVqIHuryz5ZfXO6q7IzEH5cBxsmHitamR0rpnHrxqBPJDD9GP-WVPpeYD4AX0l1UZ8qx7gNGAhCjZUgOX3VEPYqxxZJTpthRDUG11keUrj_irCbn",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9A3nbMLLWeDNFmV9hGpZOndtqvdPTpQQrbIPDW0GCgKPG52Dc6f695Zh0RBlximq3asRkdyb2uNilTf3Zn1P-8Lf0nxh5ReyPeV-kttNucOQfKswsg1_ApHAkepLB2uZn3CBJfT2b4TubrUn3ZxjqAOqJciNkAVqIHuryz5ZfXO6q7IzEH5cBxsmHitamR0rpnHrxqBPJDD9GP-WVPpeYD4AX0l1UZ8qx7gNGAhCjZUgOX3VEPYqxxZJTpthRDUG11keUrj_irCbn",
    matchScore: 96,
    year: 2023,
    maturityRating: "TV-MA",
    duration: "2h 4m"
  }
];

export const POPULAR_ON_NETFLIX: Movie[] = [
  {
    id: "superhero-sky",
    title: "Guardian Shadow",
    description: "A dramatic stance of a superhero looking down upon the high deco metropolis during a crimson storm.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8GU_rHQ5wnNc5EHWeulidKRP70JW5zs_GhF5unRJExDFqlzQO5vYN3112IVSX3OnqaPOwavOXMWerIuS2MCQdW7YdWLWS7c4EyqROJos_nSgXF8o0VM4U8D-yNk4xaJ1u-FazWNo2IHmDeJAyRTslUUMCFNvqu0N8zzERO-nsZyDOevsLA2uDnEzjelMUStF4fLFu9jntR4GkKl1E5wObN0zm_teZaZZQWbV194GiVJrx54fMg_8x7ppdl7XfhZ48XbJg6kMo6NF_",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8GU_rHQ5wnNc5EHWeulidKRP70JW5zs_GhF5unRJExDFqlzQO5vYN3112IVSX3OnqaPOwavOXMWerIuS2MCQdW7YdWLWS7c4EyqROJos_nSgXF8o0VM4U8D-yNk4xaJ1u-FazWNo2IHmDeJAyRTslUUMCFNvqu0N8zzERO-nsZyDOevsLA2uDnEzjelMUStF4fLFu9jntR4GkKl1E5wObN0zm_teZaZZQWbV194GiVJrx54fMg_8x7ppdl7XfhZ48XbJg6kMo6NF_",
    matchScore: 98,
    year: 2024,
    maturityRating: "PG-13",
    duration: "2h 10m"
  },
  {
    id: "swirling-gold",
    title: "Liquid Amber",
    description: "Ribbons of swirling molten liquid gold and crimson lava mixing into a mysterious beautiful flow.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuArLiSmxl9C9OxqiY_z0_OVvG0n-hOFCL3JEjyRvlaLVFsndIB0ztqbo9uEI-4kfks_RnvRUCGqK6z6zV3ipfzyfc-zEAH1Xh7Jy8sbbr9QdwNzycsXYONoEx301YtoF8PqpxdOB0Q9ia40TfbI6TvMdHRN53RbF2JaVq7oM3yGYcnSd7qIxwIDLTb8It24583C7zWDjtTubJ2q0X29mXlJw8LMh-vBbcS0K4po4skgiTrVwDSsBGwmbChYy_6Qk6MtFUI5aw-jWcxh",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuArLiSmxl9C9OxqiY_z0_OVvG0n-hOFCL3JEjyRvlaLVFsndIB0ztqbo9uEI-4kfks_RnvRUCGqK6z6zV3ipfzyfc-zEAH1Xh7Jy8sbbr9QdwNzycsXYONoEx301YtoF8PqpxdOB0Q9ia40TfbI6TvMdHRN53RbF2JaVq7oM3yGYcnSd7qIxwIDLTb8It24583C7zWDjtTubJ2q0X29mXlJw8LMh-vBbcS0K4po4skgiTrVwDSsBGwmbChYy_6Qk6MtFUI5aw-jWcxh",
    matchScore: 91,
    year: 2025,
    maturityRating: "TV-14",
    duration: "1h 50m"
  },
  {
    id: "porcelain-mask",
    title: "The Masquerade",
    description: "A mysterious drama following a woman who wears an intricate porcelain and golden mask to elite circles.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1YIOMSIeidkb4roJWATgkWjD4TEOEZazA9s-9hE7bQVXPBnfFtG7j79bk882Dv7fmIdjKDQBaemlU-gfE0UWchm8Tr7OG4H6K6ineFR-D9b0CphLxZ0EfZ2TL2gDIgbc4P3dAjvXyOfD0PQMJTGi4GWa3Wx_jYGrlunEYtSnIrZJn3L0fILvUAspqu52j4Mevf9Ec90_-0mNMY7y5YsUxuxERGBadLivTjwDaCMPDk0A1zrtzSJOw-wZKv_83jFFEU-r5hQ5JABBn",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1YIOMSIeidkb4roJWATgkWjD4TEOEZazA9s-9hE7bQVXPBnfFtG7j79bk882Dv7fmIdjKDQBaemlU-gfE0UWchm8Tr7OG4H6K6ineFR-D9b0CphLxZ0EfZ2TL2gDIgbc4P3dAjvXyOfD0PQMJTGi4GWa3Wx_jYGrlunEYtSnIrZJn3L0fILvUAspqu52j4Mevf9Ec90_-0mNMY7y5YsUxuxERGBadLivTjwDaCMPDk0A1zrtzSJOw-wZKv_83jFFEU-r5hQ5JABBn",
    matchScore: 97,
    year: 2024,
    maturityRating: "TV-MA",
    duration: "10 Episodes"
  },
  {
    id: "classic-car-highway",
    title: "Red Horizon",
    description: "A vintage-style cinematic look at a classic key black car traveling down an empty road at glowing magic sunset.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBwHzb238v6x76k7iyEVM9EEN2X11rQ8R87sld9Pv8T4inFx1iThYuh96D0yy-HrxFFpO8etnhw3bEaIDp2x2o4XQYsaPOs34d00qFF6kHNpCXu81yxL0wrntNmVjSncxCvMX0lOPXWfRXE1--WvP43dxycz4uWvaG8Wn2lWbkkalnIze1n_gWdFhMiGDloxqIz1ay-fqDaEZ6k_rHfNfcXYQLVho2RkjHSJ2DPsU8W0-WtTJR-foP4og56ygejs1SliPXEMh7AIi4y",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBwHzb238v6x76k7iyEVM9EEN2X11rQ8R87sld9Pv8T4inFx1iThYuh96D0yy-HrxFFpO8etnhw3bEaIDp2x2o4XQYsaPOs34d00qFF6kHNpCXu81yxL0wrntNmVjSncxCvMX0lOPXWfRXE1--WvP43dxycz4uWvaG8Wn2lWbkkalnIze1n_gWdFhMiGDloxqIz1ay-fqDaEZ6k_rHfNfcXYQLVho2RkjHSJ2DPsU8W0-WtTJR-foP4og56ygejs1SliPXEMh7AIi4y",
    matchScore: 94,
    year: 2023,
    maturityRating: "TV-PG",
    duration: "1h 35m"
  },
  {
    id: "minimalist-concrete",
    title: "Industrial Void",
    description: "Brutalist structures of slate-gray concrete capture the eerie, geometric beauty of high dystopian concrete building blocks.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJnSobxPHhGBpgsfbjGwsylKxk8DCpXHJRvVgpSTm2lXiqUiClBFTL9v-3iCIoQvKlyJbxqwm_uftWnXyvD96z677ZqjIV1JEhI9Qt5OGnFgTP3EmN8G2a639zrONSsiKEAnavyzhQzn-UrOvhXAdg-IxQnKdtVEL2E5s5T44vAY3P0zGfhaWsKsI951-5X2unCYKtijYEUwyDlwIoNH3aJpKEjXlcYmRcRzpZ4X-7KepWPuvOVQO-N_oeqgFv-k07mL13ghASRwed",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJnSobxPHhGBpgsfbjGwsylKxk8DCpXHJRvVgpSTm2lXiqUiClBFTL9v-3iCIoQvKlyJbxqwm_uftWnXyvD96z677ZqjIV1JEhI9Qt5OGnFgTP3EmN8G2a639zrONSsiKEAnavyzhQzn-UrOvhXAdg-IxQnKdtVEL2E5s5T44vAY3P0zGfhaWsKsI951-5X2unCYKtijYEUwyDlwIoNH3aJpKEjXlcYmRcRzpZ4X-7KepWPuvOVQO-N_oeqgFv-k07mL13ghASRwed",
    matchScore: 90,
    year: 2024,
    maturityRating: "TV-MA",
    duration: "2h 11m"
  },
  {
    id: "biolum-forest",
    title: "Ethereal Deer",
    description: "Bioluminescent teal undergrowth where white magical deer roam gracefully among mysterious mists.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9jZgBHj0lsM8RqWHSZgCZzslXU4DWCsWHGXTsZV173yJ7Me4XL0x6kMrhbFiSmw02mPLYD23-cFOCsXSoNepUtF4kEuLoD2v2WFVcbhF5n0yvHmkJKrA6DxBwLvmD56BVcIYrxgHgoe9bOlxZFW3v7BDSsdR8yh38R7UfGabACasaChWr4qmVBmLl6s7Z1UHRd5P7IAOfHkg7ZNWubPMCe_C5MyvE_TxqTQ6YLvuGyjC_2pI5MnOjw6v0Mvk-NEVzusSDGM9cP4uR",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9jZgBHj0lsM8RqWHSZgCZzslXU4DWCsWHGXTsZV173yJ7Me4XL0x6kMrhbFiSmw02mPLYD23-cFOCsXSoNepUtF4kEuLoD2v2WFVcbhF5n0yvHmkJKrA6DxBwLvmD56BVcIYrxgHgoe9bOlxZFW3v7BDSsdR8yh38R7UfGabACasaChWr4qmVBmLl6s7Z1UHRd5P7IAOfHkg7ZNWubPMCe_C5MyvE_TxqTQ6YLvuGyjC_2pI5MnOjw6v0Mvk-NEVzusSDGM9cP4uR",
    matchScore: 99,
    year: 2025,
    maturityRating: "G",
    duration: "2h 15m"
  }
];

export const MY_LIST: Movie[] = [
  {
    id: "sports-car",
    title: "Night Racer",
    description: "A dark sleek sports car speed racing under neon urban highlights.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXUqt0lrgLOQeOAvQu67TDQtreRcHJXosndmqp7ErK_Szm4Ysv7Eii6UoZdbQxcAcRSKvufpeewdRwo-r-XXh7GBZVF7_5niJ2FQ6Qooa7nyO0DhRwek7jz0WZD1TWf6gGI_rxtSep9CVki3V6AYVU54LkwFzzzcqJ-D6F0rqgucaDKk2v6f6CwR3QyUgw-jXyJd8HK4l6K9gH0Wp-li9xBe7e3W7pG795RHppFZfQGmobZfGT4am5sv1P0hnIeRmUjMElwIOqsBWa",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXUqt0lrgLOQeOAvQu67TDQtreRcHJXosndmqp7ErK_Szm4Ysv7Eii6UoZdbQxcAcRSKvufpeewdRwo-r-XXh7GBZVF7_5niJ2FQ6Qooa7nyO0DhRwek7jz0WZD1TWf6gGI_rxtSep9CVki3V6AYVU54LkwFzzzcqJ-D6F0rqgucaDKk2v6f6CwR3QyUgw-jXyJd8HK4l6K9gH0Wp-li9xBe7e3W7pG795RHppFZfQGmobZfGT4am5sv1P0hnIeRmUjMElwIOqsBWa",
    progress: 65,
    matchScore: 93,
    year: 2024,
    maturityRating: "PG-13",
    duration: "1h 58m"
  },
  {
    id: "bullet-train",
    title: "Express Winter",
    description: "A high-speed express bullet train casting a warm golden spotlight across cold mountain snow.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuANUMK5ntTQJqywSZBngFvI8LsVNvz2kQ1ZMQrMxB2hRJR_59cV6NShz-U9UHdxlaN5dOtGRbmrafhRLzHHzddtaf8Qz32d5EBHwkAtj9Nck9Y7QMLNBB03lrjkI9R5VVJY2Y2J96DG1XW87u2t3FMt99IdeTRqDEC2AyctfoBtVVGeS-NDKs5YVfbcYYMBqbdeKKPfhlB3f09eH0kgYzUCGBm43XKKEtLWspzTxLHS8sJKOhVEJWhjIfTNKKo8mF76OwPuvMF2wTQf",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuANUMK5ntTQJqywSZBngFvI8LsVNvz2kQ1ZMQrMxB2hRJR_59cV6NShz-U9UHdxlaN5dOtGRbmrafhRLzHHzddtaf8Qz32d5EBHwkAtj9Nck9Y7QMLNBB03lrjkI9R5VVJY2Y2J96DG1XW87u2t3FMt99IdeTRqDEC2AyctfoBtVVGeS-NDKs5YVfbcYYMBqbdeKKPfhlB3f09eH0kgYzUCGBm43XKKEtLWspzTxLHS8sJKOhVEJWhjIfTNKKo8mF76OwPuvMF2wTQf",
    progress: 20,
    matchScore: 91,
    year: 2024,
    maturityRating: "PG",
    duration: "1h 45m"
  },
  {
    id: "data-science",
    title: "Event Horizon",
    description: "Global networks and data nodes pulsate across the oceans mapping modern interconnected systems.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBwxh4fCFTUk0c5Dq4cvXhfotjXgGKLfdnXAOKWA9ZG6m_s27f14bYgLv1oPTLiEzLdCHZvshIiTso7niWgxhDaA7j9p1jVmGdVVRXgopjq97ia-_Z29Zjj-bnYkwp7PvFnHNT2xLmBrIsNLTNog5D_tAr08fMk1J3aCMPi9jAj5YcmVkl4CmrG3liHhXfiSJkKBx0bjiFC2FqpjzDt3fd0gkQia-jQr5ycfVok8XoO3TLeoNPOlbiWDS8TRDwYmmOh76Bu-M0BPfZ9",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBwxh4fCFTUk0c5Dq4cvXhfotjXgGKLfdnXAOKWA9ZG6m_s27f14bYgLv1oPTLiEzLdCHZvshIiTso7niWgxhDaA7j9p1jVmGdVVRXgopjq97ia-_Z29Zjj-bnYkwp7PvFnHNT2xLmBrIsNLTNog5D_tAr08fMk1J3aCMPi9jAj5YcmVkl4CmrG3liHhXfiSJkKBx0bjiFC2FqpjzDt3fd0gkQia-jQr5ycfVok8XoO3TLeoNPOlbiWDS8TRDwYmmOh76Bu-M0BPfZ9",
    matchScore: 95,
    year: 2025,
    maturityRating: "G",
    duration: "1h 40m"
  }
];

export const MORE_LIKE_THIS: Movie[] = [
  {
    id: "shadow-point",
    title: "Shadow Point",
    description: "A dark, moody portrait of a mysterious figure in a trench coat standing under a flickering street lamp in a fog-filled alleyway. The scene is shot in a cinematic style with heavy chiaroscuro lighting.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7eOGK6-ARldls2LeOFyDe5lNicbPt4zjiwkvgyvF8qKsEibVijGnxNQLqDMgXWGUpu3VxJjdyZwiTX-v-drHXDyWuQw9_wCVtr6JkFiOPrHed86-sy2Nltg9phTQrAegZ-Qrwv-yo0thZ11K958JZSnrF3LXyj0ntGcMxsL3aisAu0HHzb8Qiq4hJuQov1B4-3Xcn_DpB1gBFLkcLyQJ7qtm1Tcr4hIZB3drcTgt3u7qH-4yuBTV__f8Arim9daUcFQAwqFLXFPLw",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7eOGK6-ARldls2LeOFyDe5lNicbPt4zjiwkvgyvF8qKsEibVijGnxNQLqDMgXWGUpu3VxJjdyZwiTX-v-drHXDyWuQw9_wCVtr6JkFiOPrHed86-sy2Nltg9phTQrAegZ-Qrwv-yo0thZ11K958JZSnrF3LXyj0ntGcMxsL3aisAu0HHzb8Qiq4hJuQov1B4-3Xcn_DpB1gBFLkcLyQJ7qtm1Tcr4hIZB3drcTgt3u7qH-4yuBTV__f8Arim9daUcFQAwqFLXFPLw",
    matchScore: 96,
    year: 2024,
    maturityRating: "TV-MA",
    duration: "2h 3m"
  },
  {
    id: "event-horizon-space",
    title: "Event Horizon",
    description: "A spacecraft enters a glowing violet wormhole detailing kaleidoscope warp geometry.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBFvVPTxVeZOioXJYZ_mpfGwZL7LkUG_LSzh7FOBSNNc4ti8EVCkbtAi3UOIATRHut60R_gWJGCgPEEwDb2_sWm3vGOEyiJcXix8Zi_-faG_ivsX7qAcI2VP_GeB6zRzLFgdmBU76GQ7sgNfmE4k8FDdFtsZoJvyI0cbI_NxI7jpluYnE9MOcWGgKJ7mV5QiXQVWB2cPKit78tUK_GS8oD3fWG1RsUCdXF7VPP3PJWE367uyqg5pzKbzjIGWO_NOsqquXrTUGWCLbbw",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBFvVPTxVeZOioXJYZ_mpfGwZL7LkUG_LSzh7FOBSNNc4ti8EVCkbtAi3UOIATRHut60R_gWJGCgPEEwDb2_sWm3vGOEyiJcXix8Zi_-faG_ivsX7qAcI2VP_GeB6zRzLFgdmBU76GQ7sgNfmE4k8FDdFtsZoJvyI0cbI_NxI7jpluYnE9MOcWGgKJ7mV5QiXQVWB2cPKit78tUK_GS8oD3fWG1RsUCdXF7VPP3PJWE367uyqg5pzKbzjIGWO_NOsqquXrTUGWCLbbw",
    matchScore: 98,
    year: 2024,
    maturityRating: "PG-13",
    duration: "2h 12m"
  },
  {
    id: "red-sands-alien",
    title: "Red Sands",
    description: "Crimson structures of heavy crystalline minerals refract setting triple sun rays on an alien desert plain.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUcPV3t1q59qJhPHLnAlVuJVRlxEVjROI2Cgxx4USWfTe8xIaTW2FvfGBkm6UOULeQxXFq_js-UWwbLVUhnMXTBtPSTj2tqvUFTPs0AtWhjoP_KSNGKQC2siH2B8gV2v9oU_o9rIlUSyarzNdVmUnrtUuy6s3Kdgl1AZFAXFKwGTnhD88nhbvBt-zPNpBGHDHQv0BarjTA9-tqAauPLn9JPIVVC2ew0CcxB2oudPUFeKofcFtlyEL2CO7BszTkJhRFekbn4Eg_DQgT",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUcPV3t1q59qJhPHLnAlVuJVRlxEVjROI2Cgxx4USWfTe8xIaTW2FvfGBkm6UOULeQxXFq_js-UWwbLVUhnMXTBtPSTj2tqvUFTPs0AtWhjoP_KSNGKQC2siH2B8gV2v9oU_o9rIlUSyarzNdVmUnrtUuy6s3Kdgl1AZFAXFKwGTnhD88nhbvBt-zPNpBGHDHQv0BarjTA9-tqAauPLn9JPIVVC2ew0CcxB2oudPUFeKofcFtlyEL2CO7BszTkJhRFekbn4Eg_DQgT",
    matchScore: 94,
    year: 2023,
    maturityRating: "PG",
    duration: "1h 55m"
  },
  {
    id: "the-void",
    title: "The Void",
    description: "An evocative psychological thriller following minimalist architectural voids and deep crimson lines.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQbKO_zcfj8YoGH1z5Yzla-8SjvaikF4wZ2JYvU3-OLI9hwXLXOW0fWtvWSmYoKahKQHH8yDlWnTaIo1OIbYjHK70BpJns-POHO1LAUCp793QYCcYFuNK24ElquRlCjv2Ckh80sGTcswxRakWYIHQs3flp-A0slTLijO2Q1MepKtno5viWA4urPWtdkEgNQw7j-YdnHfyJeqkqbqRRfWQ2MyWSNb1l_sIq-9xfUWV2KU-nulcHJelM9I4CHfWiwU05fnRlNQdlkoo6",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQbKO_zcfj8YoGH1z5Yzla-8SjvaikF4wZ2JYvU3-OLI9hwXLXOW0fWtvWSmYoKahKQHH8yDlWnTaIo1OIbYjHK70BpJns-POHO1LAUCp793QYCcYFuNK24ElquRlCjv2Ckh80sGTcswxRakWYIHQs3flp-A0slTLijO2Q1MepKtno5viWA4urPWtdkEgNQw7j-YdnHfyJeqkqbqRRfWQ2MyWSNb1l_sIq-9xfUWV2KU-nulcHJelM9I4CHfWiwU05fnRlNQdlkoo6",
    matchScore: 90,
    year: 2024,
    maturityRating: "TV-MA",
    duration: "2h 0m"
  },
  {
    id: "circuit-break",
    title: "Circuit Break",
    description: "A mechanical android eye detailing glowing electric blue circuitry mapping sensory systems.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLPX5_LnXbBuUTdkQCke5IJSVquJhyRmfUzwcOg4EyPyrkKv6i787BrrqDQNvnY0zpJTy4Lqb8z2Ki9_sbX6gCAZUySLU95A2eXoVUtUELao2YOVNwjLKZ38kJHkAdmegC-67gEzHBkn4fXBxYvn-m2974bes35epYJwN7e0y-xfB-ONuQCpVyjUXNY18vbCIfoe8G_cP09N7BF0RSB02lGvjOKHb4qp_dXVus1M7pgIXejftZuryKGHju44RZJ9U6SE7JPzTlcZvB",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLPX5_LnXbBuUTdkQCke5IJSVquJhyRmfUzwcOg4EyPyrkKv6i787BrrqDQNvnY0zpJTy4Lqb8z2Ki9_sbX6gCAZUySLU95A2eXoVUtUELao2YOVNwjLKZ38kJHkAdmegC-67gEzHBkn4fXBxYvn-m2974bes35epYJwN7e0y-xfB-ONuQCpVyjUXNY18vbCIfoe8G_cP09N7BF0RSB02lGvjOKHb4qp_dXVus1M7pgIXejftZuryKGHju44RZJ9U6SE7JPzTlcZvB",
    matchScore: 95,
    year: 2025,
    maturityRating: "PG-13",
    duration: "1h 50m"
  },
  {
    id: "night-racer-light",
    title: "Night Racer",
    description: "Fast-moving light trails encapsulate speed and high action in tunnel sports racing.",
    bannerUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWDcxtCqFixYOhnB7JT2PgOeDGMHSWUR1TA5yc43HhUvOQX9iBN-utGhN4QiDfZqMhR82iH9EEpWeQ8AYNPID5xrgiC2tjVLAYy6RCO3SiEmKtYfNOuCygvoJuNkNFUfUNLTPkXOirjhbOJBSK9CTc6Xs7GIdGlKs9Oz6B9C79okY7Uw_oSJ4KOe5etk_u-SdRk35sI6AQrzqi0j8O-Kke6Ryc1slGluedVgM_iWJqLG99ZrHJvvraSKXRkbw6Tumywpmbn6Tl0Gib",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWDcxtCqFixYOhnB7JT2PgOeDGMHSWUR1TA5yc43HhUvOQX9iBN-utGhN4QiDfZqMhR82iH9EEpWeQ8AYNPID5xrgiC2tjVLAYy6RCO3SiEmKtYfNOuCygvoJuNkNFUfUNLTPkXOirjhbOJBSK9CTc6Xs7GIdGlKs9Oz6B9C79okY7Uw_oSJ4KOe5etk_u-SdRk35sI6AQrzqi0j8O-Kke6Ryc1slGluedVgM_iWJqLG99ZrHJvvraSKXRkbw6Tumywpmbn6Tl0Gib",
    matchScore: 93,
    year: 2024,
    maturityRating: "PG-13",
    duration: "1h 58m"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "what-is-netflix",
    question: "What is Netflix?",
    answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices. You can watch as much as you want, whenever you want without a single commercial – all for one low monthly price."
  },
  {
    id: "cost",
    question: "How much does Netflix cost?",
    answer: "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from $6.99 to $22.99 a month. No extra costs, no contracts."
  },
  {
    id: "where",
    question: "Where can I watch?",
    answer: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles."
  },
  {
    id: "cancel",
    question: "How do I cancel?",
    answer: "Netflix is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime."
  }
];

export const REPEATING_GRID_IMAGES = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBFrmZ3UjwFJ8HoA8cXBP_A_tVrnpX1rrs1ili2D5149m77K8RS0elVNjv0dGYzncR5LQJdLHsCivgaLNS5gpBEoxU6-JQwm1vxhwJRw8yCYQZSj9fEt_a4LHTEQBJ_VubGY_z4RHc51t72tDqZCg6P2o5sNeOk5rjZQtiGlE9mmpf7y3mnXDywzg_sT2FcUqwKfZv7LgqVTXiO6KfGoNoRhS6xGJAeIcBhXYZ1SRqbVvWYaV4yiuYavcyb8yPpudnnt1j4Hg_8zKKi",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDFu-UuxeH2qna7n6ibdhcVd3giRNtlsy9t6KjbSlUhDz6PYzFb08fm2VCxfYDDWni0zkq_QQAkAhS6oooyEzA1TCdtcgG6S4EPMFUv1An8KC5in71ebN_lQwiivy4OG5nnVQCNavvvRtWtzwNCU1H_gb_bUJr2ihTasAMb2LGXR7gYvvwKYn5fneyF5ab2eFMb8Ih8hptuYJCssq4TWbMcv_SXbsdP0NlSy1lbA9O9Qb1bgRZCPHPC6HuVveaB94r_37gBAsEjgYSZ",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCtK66JLBcLgYVr5faO6gjnhcFqSS8QsyvrV56pLKmUdHldyQPdRfCQobDzf4qR1duo_y0AlqxvQOws6mtU9RuUhlIJoWfIK-wWc6uWoA_-RkZv462nLnX-b1LRQJ5wujcKKhcyPxea_uJ1yNISWZgt3vVFIhBXq7wlYxRucbts6ORjgRIKY7ieGMfMXO5OXiqvQdY7xjI9aa_d3iPtMGnHKkVmO9fQ1yblhEsOcCMyzygIbLa_jEvIagsfrRGjhIJX2H5PSF_Ef8FB",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuClZji3BKUU7v-u7RIYYFHgIKIwKvh3VXGJqy5EiPxIwn5agCPz_DXfS53VMj-GFNDcwwQKknklxX7qNptz67hF19EWVhgJDUBUxAmk3R9XpRyozWYKrd_NKdTur0EB0bXxFr2QE6InoOKGERntswaZhd53DNsCwI5A2KUxv4cccH5676-T-76B1Rq1S1N1pHtyNNr6p7xLaMeLzmC6z-qI6DFh9KbXwH7QgZrHylSmwJXUy0sUDtE-1suihoTUPYZgF3mo8Xq7BZQY",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBv60EIL09Vl8Q9bkKnrynpef0kOz1rvcQ6ZnCcdfd5BxYrStJwPDLEF7jl9xsxMrbRxRbalVgbVmLlmh_EziEZlDlcEdNHezUOBjgyB4N1z5rJMDKVBRomjPbNPSO2jfuwwil9p_6g0Oz12demTwroQfrg4Lez6d99igq65ZFg8wggyj3TgAcF1XzBpeOffH_DmKS4MMTXosG2-up_PSj2T_UoMrtramfTmRWwN0NiENXvlHbFJbTu6v-gtDAWfv7SAJMjFmGHJ36e",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDcFS0mSGsWfRpbIJCh9tksU2y4Y_jucpORO4eYSWV_DQbfCVlbgoqgfSnD6Zq9VNWZvFpQuDFeSS60sgKoi0Hwik7BJxNn7bSZkiD_aTNm9tSJj_cGwjTy7SbZbc01OzrLa603XBRIMv-l3UiNIoLMzOkPo-R_JCr8eHAKB6NJKIXSNrz9WJo-oanquhHc41tPTWpfqQ86t20J-qf80D08ZvFSQ81lMIzJlLEEtS1ylT28mnwa0rQlXM-iAkAbASTBnbVNL2-0yKFw"
];
