import { Product, LookbookItem, JournalArticle } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'tailored-wool-blazer',
    name: 'Tailored Wool Blazer',
    category: 'outerwear',
    categoryLabel: 'Outerwear',
    price: 320,
    description: 'A contemporary take on a timeless silhouette. Crafted from premium Italian wool, this blazer features an oversized fit, sharp lapels, and subtle tailoring that effortlessly transitions from office to evening.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwd3TWXJZXeEsbfi9D1Dp0JjteqHwm9tovfOVh0mcLKXUPm5wsES0r12IuIblN74T4mvG5FhKFLffNmhV-JB0ugFk_kMugbG_AEj23FKRtiCsvpzXK2rtDfO1fXB5QQeQ83PhdO4hdxSr4VlQXJww-SFNRDrLTTQq0e1GpZ2aSkC7U8ehouxYAj2kYHbclMRrbyWmkCNCqftBpdUeNHj4bM2II2yGSacjRLYkgeqt5g7onRLQ6yv2F',
    hoverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuHTpjZIRdTVkkOYV7gljudlOXtqhgepowGFbTpBZUgt1XLyt9oN5alVuSBdjnlzlJz5bhoMZzVSZ3gd1g6DTsWSJzVjejA-rw_KY8e5ELxs3jsD6A0c1ITa03BEIiUZLdRbpEFsg_5ZScRVCpBfOfuWpOr9eLn7KigzDAPLSoKXssEj1knqr49Lw8qCIjwRkhWEkkyI3_kwn7MO4gX0evj86vym8MFr6EdJtg5QVrmLIPJdI_9X6m',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBwd3TWXJZXeEsbfi9D1Dp0JjteqHwm9tovfOVh0mcLKXUPm5wsES0r12IuIblN74T4mvG5FhKFLffNmhV-JB0ugFk_kMugbG_AEj23FKRtiCsvpzXK2rtDfO1fXB5QQeQ83PhdO4hdxSr4VlQXJww-SFNRDrLTTQq0e1GpZ2aSkC7U8ehouxYAj2kYHbclMRrbyWmkCNCqftBpdUeNHj4bM2II2yGSacjRLYkgeqt5g7onRLQ6yv2F',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD6w_to10oycfF70I0ZhlQA08bMhgSiMjhtCH9xYz78MrppLyws--PaD3lFKvbBDMYs_XvkXjdpanj65hu6PUTxT5ExC8cqXgqOYLM--Mt3508_udWoD7jSWvDwFpmH_a3Mtqs2S3yVtUTe8_WF8WnA94b98Wp3dvcqNlf5F_SYyiT0kBHXOKDMeAhZ8piDUjzg0nsF0jq_a8250LK9HHVODVqAmoxtduZP-eI5ywWRYPjcZknDh8mx',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDDWrHoJyrJNJ-Dc4xYiuT4kkxHK5OEU7f-S0nfHlE0bf3_ueAFMSdoVInqTJNAmiv2Ziz2wYqyg9da9aSlAltYomFtNr6PrOLpryBBZuTzfAHdoCIEZf3SEyz0SuIwdQ3LhBe4RHh7kC9e3aQmsZJ-Mpl6bs4Wn9kyYsha_PiYkA7CBGhLqcbg5A8RgZR0veDnPP05jJXKK-AUB3OeqtOPfo9tAdodpTbmbj2ncSbY36f2iJhCIUSe',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDfP6i7q2yRyIrjskrDFHXo7I7BeMsoJjHmmRm5g6K-en7Ksl863D92UdIQuPnkZA73pntd6PubmVjVpVGxO8DlC4KVth0G1r0WQTq-aHEuJXY3xz-_4uqVAv3tS7n5wp8Vi2IxgOcnh2rT5S9mteIA9DkYtAJ7rCLp1yV-xSDs-DPR7qX1dLFIDLILKJvuIZEqGiRvgos2JEJZxjG-c-O8RUlN7GnSBLKRFajuHpJtxK0-O6Dnha5j'
    ],
    colors: [
      { name: 'Ivory', hex: '#F9F8F3', bgClass: 'bg-[#F9F8F3]', borderClass: 'border-[#1A1A1A]' },
      { name: 'Charcoal', hex: '#1A1A1A', bgClass: 'bg-[#1A1A1A]', borderClass: 'border-transparent' },
      { name: 'Burgundy', hex: '#4A0E0E', bgClass: 'bg-[#4A0E0E]', borderClass: 'border-transparent' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    availableSizes: ['XS', 'S', 'M'],
    fabricCare: [
      '100% Italian Virgin Wool',
      'Lining: 100% Cupro',
      'Dry clean only',
      'Do not bleach or tumble dry',
      'Iron on low heat using pressing cloth'
    ],
    deliveryReturns: [
      'Complimentary standard shipping on all orders over $200.',
      'Express delivery (1-2 business days) available at checkout.',
      'Returns accepted within 14 days of delivery. Items must be unworn with tags attached.'
    ],
    featured: true,
    isNew: true,
    completeLookIds: ['wide-leg-silk-trousers', 'cashmere-turtleneck', 'leather-loafers'],
    altText: 'A high-resolution editorial full-body shot of a model wearing a tailored wool blazer in ivory.'
  },
  {
    id: 'silk-slip-dress',
    name: 'Silk Slip Dress',
    category: 'dresses',
    categoryLabel: 'Dresses',
    price: 280,
    description: 'An ethereal bias-cut slip dress crafted from 100% pure mulberry silk. Drapes gracefully along the natural contours of the body with adjustable delicate spaghetti straps and a clean raw-finished hem.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPGwyTSMGksfC2_GJJn6mUEAOFOWeDkS9VID8cNeZ7Q_-74JmA92gZ5-8pgd3nZPGiN0EKG2cgGB9zuxXeazjkf6A1gL5erhP_5EZkjd9W8yPnI175x-Gthy8UIic3xNj1hCti6F4JCgKACN1nyTUy3R_n-0ZNOsvAy0VK0X6VzPaFoczOufsWxU08V-uRk1w2bkat2mg3tnRdTBAfS_3x3qMQ3dTJC6XBAPoJHmt6Vx2UZjwbhQYB',
    hoverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxTXxlfPdLkmtHHqadp-rWv009G5jPAwClrU_QjsKkz6rhBE3yBPA5qlPzVIM9jcyDq7mRKsso4Y6cZDtA3TuKBDBMokWtX5d93dDK7Kw6BdcIT6W5G8Kb7rXEIKwoaaUrEogFi2sLULz2wK8lfr_eCk4ZQZ8cHAIB0dd3Z1atcSGvGkkiQc76Ltd9lwJ6ncEca6dCtCy58G4xrDuXKDX4U_6RQUs1H6CCzosL6pEimc0Ee709__1r',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAPGwyTSMGksfC2_GJJn6mUEAOFOWeDkS9VID8cNeZ7Q_-74JmA92gZ5-8pgd3nZPGiN0EKG2cgGB9zuxXeazjkf6A1gL5erhP_5EZkjd9W8yPnI175x-Gthy8UIic3xNj1hCti6F4JCgKACN1nyTUy3R_n-0ZNOsvAy0VK0X6VzPaFoczOufsWxU08V-uRk1w2bkat2mg3tnRdTBAfS_3x3qMQ3dTJC6XBAPoJHmt6Vx2UZjwbhQYB',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAxTXxlfPdLkmtHHqadp-rWv009G5jPAwClrU_QjsKkz6rhBE3yBPA5qlPzVIM9jcyDq7mRKsso4Y6cZDtA3TuKBDBMokWtX5d93dDK7Kw6BdcIT6W5G8Kb7rXEIKwoaaUrEogFi2sLULz2wK8lfr_eCk4ZQZ8cHAIB0dd3Z1atcSGvGkkiQc76Ltd9lwJ6ncEca6dCtCy58G4xrDuXKDX4U_6RQUs1H6CCzosL6pEimc0Ee709__1r'
    ],
    colors: [
      { name: 'Ivory Silk', hex: '#F9F8F3', bgClass: 'bg-[#F9F8F3]', borderClass: 'border-[#1A1A1A]' },
      { name: 'Noir', hex: '#1A1A1A', bgClass: 'bg-[#1A1A1A]', borderClass: 'border-transparent' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    availableSizes: ['XS', 'S', 'M', 'L'],
    fabricCare: [
      '100% 22 Momme Mulberry Silk',
      'Hand wash cold with silk detergent or dry clean',
      'Lay flat to dry out of direct sunlight',
      'Steam gently on reverse side'
    ],
    deliveryReturns: [
      'Complimentary carbon-neutral shipping on orders over $200.',
      'Returns accepted within 14 days.'
    ],
    featured: true,
    isNew: true,
    completeLookIds: ['tailored-wool-blazer', 'leather-loafers'],
    altText: 'A model in a flowing silk slip dress in soft ivory color.'
  },
  {
    id: 'pleated-wide-leg-trouser',
    name: 'Pleated Wide-Leg Trouser',
    category: 'trousers',
    categoryLabel: 'Trousers',
    price: 320,
    description: 'Impeccably constructed with deep front knife pleats and an architectural wide leg. High-waisted silhouette in brushed wool-blend for fluid movement and dramatic volume.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAu8rOyaZzMDvCIW2YY-37r1xtwTMQIvn9-fUmbO8FPwaXPJl_wXrIgFA4HlbTXsS-NbVf2dCMde9tqbmLBn0tsqXi--FgoMTAdo13mss5-WJRjH68A2EzRu_-PRCKIDzBhCj7ny9S4zNQBWA8RAV5c701q5wjxFKONwdZvEkAlT5MmWKJqZns8CYnSuHn07CjxFkmeMkb5x-Qad4L-QxQjlQEKJtIljHG0SNUMAkgr53MsTJiuaYsl',
    hoverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7cZ_onKpfB0Z5_aCvRnYSyyywYdv_g_ENEbSqyhcInIGtzdkuc7jHW5enHGs2Q3rZN88ZAF7ivG_zH5l4JoON3QMxi3wCslodiOX40bKIUq1mPWrfVZxzIqK2_FI8f4ebXpXqSHBiTLRBPq73PIDoQ2kXUyJwgiVuZg-rF0FQzpzQ-IIZo--d21dYwbFu0pfjVbWPaLStkfNICpLCbpyrJIJAKLWklNNxwEnxzFm4uNau7nJ5zxRO',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAu8rOyaZzMDvCIW2YY-37r1xtwTMQIvn9-fUmbO8FPwaXPJl_wXrIgFA4HlbTXsS-NbVf2dCMde9tqbmLBn0tsqXi--FgoMTAdo13mss5-WJRjH68A2EzRu_-PRCKIDzBhCj7ny9S4zNQBWA8RAV5c701q5wjxFKONwdZvEkAlT5MmWKJqZns8CYnSuHn07CjxFkmeMkb5x-Qad4L-QxQjlQEKJtIljHG0SNUMAkgr53MsTJiuaYsl',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB7cZ_onKpfB0Z5_aCvRnYSyyywYdv_g_ENEbSqyhcInIGtzdkuc7jHW5enHGs2Q3rZN88ZAF7ivG_zH5l4JoON3QMxi3wCslodiOX40bKIUq1mPWrfVZxzIqK2_FI8f4ebXpXqSHBiTLRBPq73PIDoQ2kXUyJwgiVuZg-rF0FQzpzQ-IIZo--d21dYwbFu0pfjVbWPaLStkfNICpLCbpyrJIJAKLWklNNxwEnxzFm4uNau7nJ5zxRO'
    ],
    colors: [
      { name: 'Soft Grey', hex: '#E5E5E5', bgClass: 'bg-[#E5E5E5]', borderClass: 'border-[#1A1A1A]' },
      { name: 'Charcoal', hex: '#1A1A1A', bgClass: 'bg-[#1A1A1A]', borderClass: 'border-transparent' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    availableSizes: ['XS', 'S', 'M', 'L'],
    fabricCare: [
      '85% Wool, 15% Silk',
      'Dry clean only'
    ],
    deliveryReturns: [
      'Complimentary shipping over $200.',
      '14-day exchange and returns.'
    ],
    featured: true,
    completeLookIds: ['oversized-poplin-shirt', 'cashmere-turtleneck'],
    altText: 'Wide-leg pleated trousers in a soft grey tone.'
  },
  {
    id: 'cashmere-turtleneck',
    name: 'Cashmere Turtleneck',
    category: 'knitwear',
    categoryLabel: 'Knitwear',
    price: 390,
    description: 'Sumptuously soft 100% Mongolian cashmere spun with a refined rib collar and seamless raglan sleeves. An essential layering piece offering enduring warmth and understated luxury.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjIFd0r9ACieWBar9S8SYj9vEG9JZblTd7M_EEZgcJc7rl5_dU2b1s_yHuSZoV_WAD6VR3daXa_YO6sZpmAR8tu0lidEza11oIicTgL6YqabP6UzX08cC0YMO-p27-xqlbdY6WA4bRO_QTJ8-OqmJu7UNG6G8JU4hoD2bRsqI0QJ9d6Y2YOCZ4QkksIz9ubXHp62P_aRPk_6ToKBpjQbyN8GYA7WHGr7o969qk63Fgbbe1PIOU84Xp',
    hoverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeRPianHXxZmwobAoOYqZ155b4yQxv8vSxGeCPF9OJs04e9ntyS9_LZW_hL3ypsnHf-YEdRFMK2i48s0_OUGVC8ItiilFrD8ivtFQZhW_gAE5kiBbKW__9XXyOGctQbWxsZ0_jPNjI6ZRGNMqxmEblsaFvNPxO7s5VofWB_oNRnjOFuZShFKQXAJT0SmPEIVy-2Nv5IFWM5ipyixlWKuHSzWf7HSvC_fXzOfqkPD1l-ThtS4V93Yhc',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCjIFd0r9ACieWBar9S8SYj9vEG9JZblTd7M_EEZgcJc7rl5_dU2b1s_yHuSZoV_WAD6VR3daXa_YO6sZpmAR8tu0lidEza11oIicTgL6YqabP6UzX08cC0YMO-p27-xqlbdY6WA4bRO_QTJ8-OqmJu7UNG6G8JU4hoD2bRsqI0QJ9d6Y2YOCZ4QkksIz9ubXHp62P_aRPk_6ToKBpjQbyN8GYA7WHGr7o969qk63Fgbbe1PIOU84Xp',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCeRPianHXxZmwobAoOYqZ155b4yQxv8vSxGeCPF9OJs04e9ntyS9_LZW_hL3ypsnHf-YEdRFMK2i48s0_OUGVC8ItiilFrD8ivtFQZhW_gAE5kiBbKW__9XXyOGctQbWxsZ0_jPNjI6ZRGNMqxmEblsaFvNPxO7s5VofWB_oNRnjOFuZShFKQXAJT0SmPEIVy-2Nv5IFWM5ipyixlWKuHSzWf7HSvC_fXzOfqkPD1l-ThtS4V93Yhc',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDqdhJ21WgCgqZFh8AJBrooJgLtSeltVwh2uzZi6Up4JfW51OvcL-Y-meIcexXfiSCTS1SSWlijH4J4_48rG-hhde0ZIIon0zqUrt0UjWNTM9s5tbDAF-BrD3HKsueAsDiFp_PgLmueLhtLDFV2lJ6h4ZBXlFLrTmSxZGalo1giDebqKJenuBDPLnKymlbSiyMJIAwbeJMhOnDxwBUeeJckHvMzjW2qwHkRsqQEzLOB0wN0EwGuF-8E'
    ],
    colors: [
      { name: 'Burgundy', hex: '#4A0E0E', bgClass: 'bg-[#4A0E0E]', borderClass: 'border-[#1A1A1A]' },
      { name: 'Charcoal Grey', hex: '#2F3131', bgClass: 'bg-[#2F3131]', borderClass: 'border-transparent' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    availableSizes: ['XS', 'S', 'M'],
    fabricCare: [
      '100% Grade-A Mongolian Cashmere',
      'Hand wash cold with cashmere wash or professional dry clean',
      'Do not wring; roll in towel to remove excess water'
    ],
    deliveryReturns: [
      'Free worldwide delivery on orders over $200.'
    ],
    featured: true,
    completeLookIds: ['tailored-wool-blazer', 'pleated-wide-leg-trouser', 'leather-loafers'],
    altText: 'Cashmere turtleneck sweater in deep burgundy.'
  },
  {
    id: 'structured-linen-skirt',
    name: 'Structured Linen Skirt',
    category: 'skirts',
    categoryLabel: 'Skirts',
    price: 240,
    description: 'Clean high-rise midi skirt tailored from heavy-gauge Belgian flax linen. Features subtle asymmetric paneling, a side slit for natural walking freedom, and a flat front closure.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAr8AM6ALGa65UWO6vjFoLE1GqX34E3NT0_DmXjYszJ0ZGXpmC0jgEdwo_7ZQ8ch2modPdciOqQIpRcFQ96ancqiDw7NVH32M1gNYhgPT7YmIQohEchlIA5Uhl4MHWs3jnMf069ULZbuuqXw7wEmNZL42f28Six5FLjOxwek3iIR2lp7pckC0Cvbl-rjsx2jGcqz4o95UM2Ycxm1M6etSsQsIFcs6E-_yzrmbGxePNHYX2CrzYjlIa4',
    hoverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4dGN1LC6S4caw95tf_4cAvdjOZJTKanko63ipIfeq8zPXxxNUjQSpONuJY0j83OYpfaQsnupJ9P-3n5GpbGaNaUcqHC8TV157xG8J7KNoxsaO0oKWcygPbwSKJKUKsXu_MsmAE_APCU6FczagNuwDVlbnbPMmf3NjSvikkwQLSj-0dA6PHu2PCogaOcrFSlmMKlHWl8c5O6ELSshA5b5Kuq_CxGnKQ65tyzQvK8C7dRcOFY8EdDTD',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAr8AM6ALGa65UWO6vjFoLE1GqX34E3NT0_DmXjYszJ0ZGXpmC0jgEdwo_7ZQ8ch2modPdciOqQIpRcFQ96ancqiDw7NVH32M1gNYhgPT7YmIQohEchlIA5Uhl4MHWs3jnMf069ULZbuuqXw7wEmNZL42f28Six5FLjOxwek3iIR2lp7pckC0Cvbl-rjsx2jGcqz4o95UM2Ycxm1M6etSsQsIFcs6E-_yzrmbGxePNHYX2CrzYjlIa4',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD4dGN1LC6S4caw95tf_4cAvdjOZJTKanko63ipIfeq8zPXxxNUjQSpONuJY0j83OYpfaQsnupJ9P-3n5GpbGaNaUcqHC8TV157xG8J7KNoxsaO0oKWcygPbwSKJKUKsXu_MsmAE_APCU6FczagNuwDVlbnbPMmf3NjSvikkwQLSj-0dA6PHu2PCogaOcrFSlmMKlHWl8c5O6ELSshA5b5Kuq_CxGnKQ65tyzQvK8C7dRcOFY8EdDTD'
    ],
    colors: [
      { name: 'Natural Sand', hex: '#F9F8F3', bgClass: 'bg-[#F9F8F3]', borderClass: 'border-[#1A1A1A]' },
      { name: 'Raw Black', hex: '#1A1A1A', bgClass: 'bg-[#1A1A1A]', borderClass: 'border-transparent' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    availableSizes: ['XS', 'S', 'M'],
    fabricCare: [
      '100% Belgian Flax Linen',
      'Machine wash gentle cold or dry clean'
    ],
    deliveryReturns: [
      '14-day hassle-free return window.'
    ],
    completeLookIds: ['oversized-poplin-shirt', 'leather-loafers'],
    altText: 'Structured linen midi skirt in natural ivory tone.'
  },
  {
    id: 'oversized-poplin-shirt',
    name: 'Oversized Poplin Shirt',
    category: 'tops',
    categoryLabel: 'Tops',
    price: 190,
    description: 'Crisp long-staple organic cotton poplin tailored with an architectural dropped shoulder, mother-of-pearl buttons, and elongated cuffs designed to be rolled or cuffed.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABPoBKKwmLNDKoqW0z-GzvVREteeRDGXvWEsavEK6e8KzmkjqHTEkuIMx4nnfrWThPbzAzi8-obqvZOoad9bqahTAnOYC4Q5G5cb9zMPe2zjw7ak6pf6XovuqQwOkJWh5jFoqHe8-Tnc_2R3Udxk5-S0CvVOB7G3ouzD_yjV5jSe14Of-AXKeIIUNnWPXg943pCcs1gfKvqV3Gc-GR9BdHAyIYp9__g-26sNJpiH8R02Z0oVzQiZJk',
    hoverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUgfsR_jpsELjkGtznfUQJ_4uIIsoL_fLq3S9qjZ4Lan5T7KcN630Hprq1knq9KtFov19A2ga3xdXBWKbIfzGCLRNiaVBPOKUT5kxILuBDKMeuj_fUd1emr6FdmWorEEpTO4R2HnO82A9F_Mpkx5aQfcYtgFiVLjqX9a0dw2zhY9YlSQYmAmD5TiJ7qUghWWt68HqzspG3xYQUdVvRCzRN4fjBHqye9tyQUAVuUxSe_Spy2AY-fsFZ',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuABPoBKKwmLNDKoqW0z-GzvVREteeRDGXvWEsavEK6e8KzmkjqHTEkuIMx4nnfrWThPbzAzi8-obqvZOoad9bqahTAnOYC4Q5G5cb9zMPe2zjw7ak6pf6XovuqQwOkJWh5jFoqHe8-Tnc_2R3Udxk5-S0CvVOB7G3ouzD_yjV5jSe14Of-AXKeIIUNnWPXg943pCcs1gfKvqV3Gc-GR9BdHAyIYp9__g-26sNJpiH8R02Z0oVzQiZJk',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCUgfsR_jpsELjkGtznfUQJ_4uIIsoL_fLq3S9qjZ4Lan5T7KcN630Hprq1knq9KtFov19A2ga3xdXBWKbIfzGCLRNiaVBPOKUT5kxILuBDKMeuj_fUd1emr6FdmWorEEpTO4R2HnO82A9F_Mpkx5aQfcYtgFiVLjqX9a0dw2zhY9YlSQYmAmD5TiJ7qUghWWt68HqzspG3xYQUdVvRCzRN4fjBHqye9tyQUAVuUxSe_Spy2AY-fsFZ'
    ],
    colors: [
      { name: 'Crisp White', hex: '#FFFFFF', bgClass: 'bg-white', borderClass: 'border-[#1A1A1A]' },
      { name: 'Classic Sky', hex: '#D8E2EC', bgClass: 'bg-[#D8E2EC]', borderClass: 'border-transparent' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    availableSizes: ['XS', 'S', 'M', 'L'],
    fabricCare: [
      '100% GOTS Certified Organic Cotton Poplin',
      'Machine wash 30°C delicate cycle',
      'Hot iron while slightly damp'
    ],
    deliveryReturns: [
      'Free standard delivery.'
    ],
    completeLookIds: ['structured-linen-skirt', 'pleated-wide-leg-trouser'],
    altText: 'Oversized poplin button-down shirt in crisp white.'
  },
  {
    id: 'wide-leg-silk-trousers',
    name: 'Wide Leg Silk Trousers',
    category: 'trousers',
    categoryLabel: 'Trousers',
    price: 240,
    description: 'High-waisted flowing silk trousers with fluid draping and an elasticated back waistband for comfort without compromising structure.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8Xp3Xmc8YslRYBDaFq0Krm4DWzp6gQt7b3Ss_5a7G4uKMJS445yLiZrrN8J8L_aoJwEQJaLocmJxBo74ol3xDoQBndEg1IEE1p1BaPOdn0ZR7q_lgLitQBxn9wXr4KoxTGy6MRN0H1zSObAMjvbbSd0AQAUvNh78XpRSci6GcBRxBxlK4zzq3GM0sxTQwXfeNfwYbtRQq5whbTZ4lI7pgeRYHaTwSy1djpwM5Vx6VLNkq0tgw15h0',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB8Xp3Xmc8YslRYBDaFq0Krm4DWzp6gQt7b3Ss_5a7G4uKMJS445yLiZrrN8J8L_aoJwEQJaLocmJxBo74ol3xDoQBndEg1IEE1p1BaPOdn0ZR7q_lgLitQBxn9wXr4KoxTGy6MRN0H1zSObAMjvbbSd0AQAUvNh78XpRSci6GcBRxBxlK4zzq3GM0sxTQwXfeNfwYbtRQq5whbTZ4lI7pgeRYHaTwSy1djpwM5Vx6VLNkq0tgw15h0'
    ],
    colors: [
      { name: 'Soft Ivory', hex: '#F9F8F3', bgClass: 'bg-[#F9F8F3]', borderClass: 'border-[#1A1A1A]' },
      { name: 'Onyx', hex: '#1A1A1A', bgClass: 'bg-[#1A1A1A]', borderClass: 'border-transparent' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    availableSizes: ['XS', 'S', 'M', 'L'],
    fabricCare: [
      '100% Silk Crepe de Chine',
      'Dry clean only'
    ],
    deliveryReturns: [
      'Free standard shipping on all orders.'
    ],
    completeLookIds: ['tailored-wool-blazer', 'cashmere-turtleneck'],
    altText: 'Wide-leg silk trousers in soft ivory shade.'
  },
  {
    id: 'leather-loafers',
    name: 'Leather Loafers',
    category: 'shoes',
    categoryLabel: 'Footwear',
    price: 290,
    description: 'Artisan handcrafted in Tuscany from vegetable-tanned Italian calfskin. Features a padded leather insole, stacked heel, and minimal almond toe profile.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZ2OmbcQLDYn7elOOlFMwDLGZcXGNse-sXktdPE_sHk8xigHplJOMZHBjdWf4BvyjhpPIPpPqsomYBgVKjAxADn3cT4UBcJY7mdj_aFdKvgf-d0rFMuPc2KnEA_zibgSPzlZDs7rjleRE2mzi4ASqMShUBsaEtrVHw5y8TggmYUOMABMlfhgv8TZhCPrY9lrnTeTIwPmQPtXIV7d3Wtt4nygpLW_98PRdmuwamo7Zcw2apThG89Qzd',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCZ2OmbcQLDYn7elOOlFMwDLGZcXGNse-sXktdPE_sHk8xigHplJOMZHBjdWf4BvyjhpPIPpPqsomYBgVKjAxADn3cT4UBcJY7mdj_aFdKvgf-d0rFMuPc2KnEA_zibgSPzlZDs7rjleRE2mzi4ASqMShUBsaEtrVHw5y8TggmYUOMABMlfhgv8TZhCPrY9lrnTeTIwPmQPtXIV7d3Wtt4nygpLW_98PRdmuwamo7Zcw2apThG89Qzd'
    ],
    colors: [
      { name: 'Nero Black', hex: '#1A1A1A', bgClass: 'bg-[#1A1A1A]', borderClass: 'border-[#1A1A1A]' },
      { name: 'Cognac', hex: '#7A3E22', bgClass: 'bg-[#7A3E22]', borderClass: 'border-transparent' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    availableSizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40'],
    fabricCare: [
      '100% Full-grain Italian Calfskin',
      'Handmade leather sole with rubber heel cap',
      'Store with cedar shoe trees'
    ],
    deliveryReturns: [
      'Complimentary shoe bag included with every order.'
    ],
    completeLookIds: ['tailored-wool-blazer', 'pleated-wide-leg-trouser'],
    altText: 'Sleek, minimalist black leather loafers.'
  },
  {
    id: 'the-silk-trench',
    name: 'The Silk Trench',
    category: 'outerwear',
    categoryLabel: 'Outerwear',
    price: 650,
    description: 'An iconic, lightweight fluid trench coat tailored from unlined double-faced washed silk. Features a storm flap, belted waist, and deep welt pockets for effortless movement.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZrnFJaAv9mF3B2YFGElFJf2RmtJAIeIIGeMoabWDtNqLPFhq3u4bwwDXd87UMhutioG7-gIBu7QQJ-H_7WKQvzkcwqVyGmddHGvjkLXYySbkZZL3sF30CPflCuTG1if1Qwm6JwlMCwbkuiQW8DZz7-GDzHvPDFwO3DYRHz2Y6gQWR-89ZFvdnShzI6WCSlm5DUMKIH02qasXMlGR4QRFALRsSeIk3uGYiUH_c3WK0XggR9A8eDPi0',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBZrnFJaAv9mF3B2YFGElFJf2RmtJAIeIIGeMoabWDtNqLPFhq3u4bwwDXd87UMhutioG7-gIBu7QQJ-H_7WKQvzkcwqVyGmddHGvjkLXYySbkZZL3sF30CPflCuTG1if1Qwm6JwlMCwbkuiQW8DZz7-GDzHvPDFwO3DYRHz2Y6gQWR-89ZFvdnShzI6WCSlm5DUMKIH02qasXMlGR4QRFALRsSeIk3uGYiUH_c3WK0XggR9A8eDPi0'
    ],
    colors: [
      { name: 'Ivory Sand', hex: '#F9F8F3', bgClass: 'bg-[#F9F8F3]', borderClass: 'border-[#1A1A1A]' },
      { name: 'Charcoal', hex: '#1A1A1A', bgClass: 'bg-[#1A1A1A]', borderClass: 'border-transparent' }
    ],
    sizes: ['1 (XS/S)', '2 (S/M)', '3 (M/L)', '4 (L/XL)'],
    availableSizes: ['1 (XS/S)', '2 (S/M)', '3 (M/L)'],
    fabricCare: [
      '100% Washed Heavy Mulberry Silk',
      'Dry clean only'
    ],
    deliveryReturns: [
      'Complimentary garment bag and hanger included.'
    ],
    isNew: true,
    altText: 'Woman in flowing ivory silk trench coat in Milan.'
  },
  {
    id: 'heavyweight-knit',
    name: 'Heavyweight Knit Sweater',
    category: 'knitwear',
    categoryLabel: 'Knitwear',
    price: 410,
    description: 'Chunky fisherman cable knit sweater hand-loomed in Scotland with 5-gauge pure lambswool and cashmere blend with oversized cuffs and horn buttons.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOQn3OH9W4GofYn1VTyG22FjhwKK1WjfYETo6EoGa4FWyOPpQdKynYzq1fAt83XjQ5Yn2IjpL9ueilz8neWTrnxjZeLmjOOCCFwOWwVC5cxlO22hQBEqj-yWYxhgz_IYNRD20ORNG2RTvc8phayQl2FmG0LlNnCHhEFSrsBfgms6O2s45KC31Wbp41e7smsLXDTYDBuOogC70AtJ10l09IZLhDsQZJ75ztxImsLbi5WMEk71Pb006g',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCOQn3OH9W4GofYn1VTyG22FjhwKK1WjfYETo6EoGa4FWyOPpQdKynYzq1fAt83XjQ5Yn2IjpL9ueilz8neWTrnxjZeLmjOOCCFwOWwVC5cxlO22hQBEqj-yWYxhgz_IYNRD20ORNG2RTvc8phayQl2FmG0LlNnCHhEFSrsBfgms6O2s45KC31Wbp41e7smsLXDTYDBuOogC70AtJ10l09IZLhDsQZJ75ztxImsLbi5WMEk71Pb006g'
    ],
    colors: [
      { name: 'Charcoal Melange', hex: '#2F3131', bgClass: 'bg-[#2F3131]', borderClass: 'border-[#1A1A1A]' },
      { name: 'Pale Grey', hex: '#E5E5E5', bgClass: 'bg-[#E5E5E5]', borderClass: 'border-transparent' }
    ],
    sizes: ['One Size (OS)'],
    availableSizes: ['One Size (OS)'],
    fabricCare: [
      '70% Lambswool, 30% Cashmere',
      'Hand wash cold or dry clean'
    ],
    deliveryReturns: [
      'Free standard shipping worldwide.'
    ],
    altText: 'Close up of the cuff of a heavy deep charcoal knit sweater.'
  },
  {
    id: 'pleated-midi-skirt',
    name: 'Pleated Midi Skirt',
    category: 'skirts',
    categoryLabel: 'Skirts',
    price: 360,
    description: 'Precision permanent sunburst pleating in rich deep burgundy crepe. Features dynamic movement, an invisible side zip, and fine French seams.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0WcpgxgY5PbC7ecEtPlesMG0hjROXhMqZroumdvwioOBfonCp2b5sis_NcKjDaOq7mUFNdeJZ-GHivNOVUBdW1iLw9Q2LWvH6K3amuu6apYc3Z530gTmI7jmoIfWxEulZw2jY1wF9YNf_cgTe_wH39RYiLmNBhjKZNTLdTWMnTU21D1P8xpjIHIvyuQgh2vWwx22Kb9nRm5Z30jLoqVjApgqHWaYcoCYhLIZkhjlWl7xpPCYpLgkO',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB0WcpgxgY5PbC7ecEtPlesMG0hjROXhMqZroumdvwioOBfonCp2b5sis_NcKjDaOq7mUFNdeJZ-GHivNOVUBdW1iLw9Q2LWvH6K3amuu6apYc3Z530gTmI7jmoIfWxEulZw2jY1wF9YNf_cgTe_wH39RYiLmNBhjKZNTLdTWMnTU21D1P8xpjIHIvyuQgh2vWwx22Kb9nRm5Z30jLoqVjApgqHWaYcoCYhLIZkhjlWl7xpPCYpLgkO'
    ],
    colors: [
      { name: 'Burgundy', hex: '#4A0E0E', bgClass: 'bg-[#4A0E0E]', borderClass: 'border-[#1A1A1A]' },
      { name: 'Noir', hex: '#1A1A1A', bgClass: 'bg-[#1A1A1A]', borderClass: 'border-transparent' }
    ],
    sizes: ['1 (XS)', '2 (S)', '3 (M)', '4 (L)'],
    availableSizes: ['1 (XS)', '2 (S)', '3 (M)', '4 (L)'],
    fabricCare: [
      '100% Japanese High-Twist Georgette Crepe',
      'Dry clean only'
    ],
    deliveryReturns: [
      '14 days return policy.'
    ],
    altText: 'Pleated midi skirt in deep burgundy flare out.'
  },
  {
    id: 'structured-vest',
    name: 'Structured Vest',
    category: 'outerwear',
    categoryLabel: 'Outerwear',
    price: 275,
    description: 'Sleeveless tailored waistcoat vest crafted in soft grey virgin wool with double-breasted button front, peak lapels, and welt pockets.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBo6_3dr7Ce-axTjGwBmRdstR9DIt5E5rd1PAQOjEBSSBDqzx0rgsj2ZWeKgG-XKGe_jytmGLYMVR-u0JXSvcPYFuaCwAzsdaTd0IfxAm7uA25zfpNGA5DOXu1_3fNPQWM3bgA9QKbKTnNtmDFwwvQ-YIOeAj1Ivx-LHL-P4IhyXuq7fgvhPqIvTOxXeRvA-tjxmNlMph9kb7tWP22bDWWxLkRFSL7bB4NvzGMbdH_fY6s509WcOcpy',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBo6_3dr7Ce-axTjGwBmRdstR9DIt5E5rd1PAQOjEBSSBDqzx0rgsj2ZWeKgG-XKGe_jytmGLYMVR-u0JXSvcPYFuaCwAzsdaTd0IfxAm7uA25zfpNGA5DOXu1_3fNPQWM3bgA9QKbKTnNtmDFwwvQ-YIOeAj1Ivx-LHL-P4IhyXuq7fgvhPqIvTOxXeRvA-tjxmNlMph9kb7tWP22bDWWxLkRFSL7bB4NvzGMbdH_fY6s509WcOcpy'
    ],
    colors: [
      { name: 'Soft Grey', hex: '#E5E5E5', bgClass: 'bg-[#E5E5E5]', borderClass: 'border-[#1A1A1A]' },
      { name: 'Ivory', hex: '#F9F8F3', bgClass: 'bg-[#F9F8F3]', borderClass: 'border-transparent' }
    ],
    sizes: ['1 (XS/S)', '2 (S/M)', '3 (M/L)'],
    availableSizes: ['1 (XS/S)', '2 (S/M)', '3 (M/L)'],
    fabricCare: [
      '100% Virgin Wool',
      'Dry clean only'
    ],
    deliveryReturns: [
      'Complimentary shipping over $200.'
    ],
    altText: 'Tailored structured vest in soft grey by concrete architecture.'
  }
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'look-1',
    title: 'The Silk Trench',
    subtitle: 'Ivory / Size 1-4',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZrnFJaAv9mF3B2YFGElFJf2RmtJAIeIIGeMoabWDtNqLPFhq3u4bwwDXd87UMhutioG7-gIBu7QQJ-H_7WKQvzkcwqVyGmddHGvjkLXYySbkZZL3sF30CPflCuTG1if1Qwm6JwlMCwbkuiQW8DZz7-GDzHvPDFwO3DYRHz2Y6gQWR-89ZFvdnShzI6WCSlm5DUMKIH02qasXMlGR4QRFALRsSeIk3uGYiUH_c3WK0XggR9A8eDPi0',
    aspectRatio: 'aspect-[3/4]',
    description: 'Captured on the cobblestones of Milan. Effortless daytime sophistication.',
    relatedProductId: 'the-silk-trench'
  },
  {
    id: 'look-2',
    title: 'Heavyweight Knit',
    subtitle: 'Charcoal / OS',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOQn3OH9W4GofYn1VTyG22FjhwKK1WjfYETo6EoGa4FWyOPpQdKynYzq1fAt83XjQ5Yn2IjpL9ueilz8neWTrnxjZeLmjOOCCFwOWwVC5cxlO22hQBEqj-yWYxhgz_IYNRD20ORNG2RTvc8phayQl2FmG0LlNnCHhEFSrsBfgms6O2s45KC31Wbp41e7smsLXDTYDBuOogC70AtJ10l09IZLhDsQZJ75ztxImsLbi5WMEk71Pb006g',
    aspectRatio: 'aspect-[4/5]',
    offsetClass: 'md:mt-32',
    description: 'Rich tactility in brushed cashmere and Scottish lambswool.',
    relatedProductId: 'heavyweight-knit'
  },
  {
    id: 'look-3',
    title: 'Pleated Midi',
    subtitle: 'Burgundy / Size 1-4',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0WcpgxgY5PbC7ecEtPlesMG0hjROXhMqZroumdvwioOBfonCp2b5sis_NcKjDaOq7mUFNdeJZ-GHivNOVUBdW1iLw9Q2LWvH6K3amuu6apYc3Z530gTmI7jmoIfWxEulZw2jY1wF9YNf_cgTe_wH39RYiLmNBhjKZNTLdTWMnTU21D1P8xpjIHIvyuQgh2vWwx22Kb9nRm5Z30jLoqVjApgqHWaYcoCYhLIZkhjlWl7xpPCYpLgkO',
    aspectRatio: 'aspect-[4/5]',
    description: 'Dynamic geometric sunburst pleats caught in fluid motion.',
    relatedProductId: 'pleated-midi-skirt'
  },
  {
    id: 'look-4',
    title: 'Structured Vest',
    subtitle: 'Soft Grey / Size 1-3',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBo6_3dr7Ce-axTjGwBmRdstR9DIt5E5rd1PAQOjEBSSBDqzx0rgsj2ZWeKgG-XKGe_jytmGLYMVR-u0JXSvcPYFuaCwAzsdaTd0IfxAm7uA25zfpNGA5DOXu1_3fNPQWM3bgA9QKbKTnNtmDFwwvQ-YIOeAj1Ivx-LHL-P4IhyXuq7fgvhPqIvTOxXeRvA-tjxmNlMph9kb7tWP22bDWWxLkRFSL7bB4NvzGMbdH_fY6s509WcOcpy',
    aspectRatio: 'aspect-[3/4]',
    offsetClass: 'md:mt-24',
    description: 'Architectural lines and monolithic grey neutrals in dialogue.',
    relatedProductId: 'structured-vest'
  }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'architectural-tailoring',
    title: 'The Art of Architectural Tailoring',
    subtitle: 'Form, Function, and the Tension of Negative Space',
    date: 'October 14, 2024',
    readTime: '4 min read',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbbdA8Lq2wqVcl_Fhc_F8UajtsfRyQ3XDKlOoaNhMcLe8zjQpBwVbpnvy3T9i1JpLs5pY4tUgQBEfSuc-DLnaArhOVmcEk2YAizg-ulK-Fm6hX-7MB8vYYj3Ew8jc8-NJlM9kMMB6D8Y8WGthVLo1e8fKSU-CMGtGC4ZUvF2LDMBx0WFehCwgqZ5slz--rKyLl4xG6dsx_K72BkGL0a3Sfr6r-SF2BYb3aCEtZHidF52RcBlKiESvJ',
    excerpt: 'How our atelier balances rigorous geometric proportions with the relaxed fluidity required for contemporary living.',
    content: [
      'Tailoring is never merely about cutting cloth to the figure; it is an act of architectural sculpture that shapes how the wearer moves, breathes, and experiences space.',
      'In our Milanese workshops, each blazer undergoes over forty distinct pressings during its construction. By anchoring the chest with a floating natural horsehair canvas rather than synthetic fusing, the garment molds to your unique posture over years of wear.',
      'We believe quiet luxury resides in the invisible choices: the precise curve of a lapel roll, the tactile weight of 360gsm double-woven wool, and the absence of superfluous embellishment.'
    ]
  },
  {
    id: 'natural-fibers-philosophy',
    title: 'Pure Materials: Mongolian Cashmere & Mulberry Silk',
    subtitle: 'Traceability and the tactile language of raw luxury',
    date: 'September 28, 2024',
    readTime: '6 min read',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOQn3OH9W4GofYn1VTyG22FjhwKK1WjfYETo6EoGa4FWyOPpQdKynYzq1fAt83XjQ5Yn2IjpL9ueilz8neWTrnxjZeLmjOOCCFwOWwVC5cxlO22hQBEqj-yWYxhgz_IYNRD20ORNG2RTvc8phayQl2FmG0LlNnCHhEFSrsBfgms6O2s45KC31Wbp41e7smsLXDTYDBuOogC70AtJ10l09IZLhDsQZJ75ztxImsLbi5WMEk71Pb006g',
    excerpt: 'An exploration of our sustainable ethical sourcing partnerships with heritage spinners across Mongolia and Northern Italy.',
    content: [
      'The touch of raw material on bare skin is the fundamental truth of any garment.',
      'Our grade-A cashmere fibers measure under 15 microns in diameter, ethically combed during spring molting by nomadic herders in the inner grasslands of Mongolia. Spun at historical mills in Biella, Italy, they yield garments of weightless thermal regulation.',
      'When you invest in enduring materials, clothing ceases to be disposable and becomes an intimate heirloom.'
    ]
  }
];
