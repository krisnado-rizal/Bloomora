// Times are seconds from the start of each shot.
function arrivalLines() {
  const lead = p.members[p.lead]
  const others = p.members.filter((person) => person !== lead)
  const mate = others[0] || lead
  const second = others[1] || lead
  return [
    [
      [
        0,
        lead,
        t(
          `Tim ${tr(p.name)}, semua sudah naik?`,
          `Team ${tr(p.name)}, everyone on board?`,
        ),
      ],
      [
        4.4,
        mate,
        t(
          'Sudah! Aku juga bawa lentera buatan Ibu.',
          'Yes! I brought the lantern Mum made.',
        ),
      ],
      [
        9.2,
        second,
        t(
          'Kita lepas lenteranya di laut, lalu balik buat pesta, kan?',
          'We’ll float the lantern out here, then head back for the festival, right?',
        ),
      ],
      [
        13.8,
        mate,
        t(
          'Iya. Ibu nunggu kita di dermaga.',
          'Yes. Mum’s waiting for us at the dock.',
        ),
      ],
    ],
    [
      [0, mate, t('Awas, ada karang di depan!', 'Watch out! Rocks ahead!')],
      [
        2.7,
        lead,
        t('Pegangan! Kita menabrak karang!', 'Hold on! We hit the rocks!'),
      ],
      [
        5.45,
        mate,
        t(
          'Aduh, lenteraku jatuh ke laut!',
          'Oh no, my lantern fell overboard!',
        ),
      ],
    ],
    [
      [
        0,
        lead,
        t(
          `Kita terdampar di Pulau ${p.isle}. Semua aman?`,
          `We’re stuck on ${p.isle} Island. Is everyone okay?`,
        ),
      ],
      [4, mate, stormReport()],
      [
        8.6,
        second,
        t(
          'Terus, kita bisa dapat bahan dari mana?',
          'Where can we get the parts we need?',
        ),
      ],
      [
        12,
        others[1] ? lead : mate,
        t(
          'Kita bagi tugas, ya. Setiap tugas yang disetujui dapat satu bahan.',
          'Let’s split up the work. We get supplies for each approved task.',
        ),
      ],
    ],
    [
      [
        0,
        lead,
        t(
          'Kapalnya sudah siap. Ayo, kita pulang!',
          'The boat’s ready. Let’s go home!',
        ),
      ],
      [
        3.7,
        mate,
        t(
          'Aku bisa lihat lampu kota dari sini!',
          'I can see the city lights from here!',
        ),
      ],
    ],
    [
      [
        0,
        lead,
        t(
          'Kita sampai! Pestanya masih ramai.',
          'We made it! The festival’s still going.',
        ),
      ],
      [3.6, mate, t('Itu Ibu!', 'There’s Mum!')],
      [5.9, second, t('Dia bawa apa, tuh?', 'What’s she holding?')],
      [
        9.2,
        mate,
        t(
          'Lentera! Ternyata Ibu bikin satu lagi.',
          'A lantern! Mum made another one.',
        ),
      ],
      [
        13.6,
        lead,
        t(
          'Yuk, kita lepas bareng. Kali ini dari dermaga saja!',
          'Let’s float it together. From the dock this time!',
        ),
      ],
    ],
  ]
}

function salvageLines(a) {
  const member = p.members[a.m]
  // If the lead worked on the task, let their reviewer answer.
  const partner =
    p.members[reviewerFor(a)] ||
    p.members.find((user) => user !== member) ||
    member
  const lines = [
    [
      t(
        'Papan kayunya sudah kupotong sesuai ukuran.',
        'I cut the boards to size.',
      ),
      t(
        'Pas! Kita bisa pakai ini buat menutup bagian yang bocor.',
        'Perfect! We can use these to patch the leak.',
      ),
    ],
    [
      t(
        'Aku sudah pasang porosnya. Coba putar kemudinya.',
        'I fitted the shaft. Try turning the wheel.',
      ),
      t('Sudah bisa belok kiri dan kanan lagi!', 'It turns both ways again!'),
    ],
    [
      t(
        'Bagian layar yang sobek sudah kujahit.',
        'I stitched up the tear in the sail.',
      ),
      t(
        'Jahitannya kuat. Layarnya siap dipasang!',
        'The stitches are holding. We can put the sail back up!',
      ),
    ],
  ][a.part]
  return [
    [0, member, lines[0]],
    [3.8, partner, lines[1]],
  ]
}
