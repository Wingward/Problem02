// Görevler:
// - Global count değişkeni yerine useState veya useReducer hook'unu kullanarak tartışma numaralarını güvenli şekilde yönetin.
// - Tartışma listesi (Discussions) ve tartışma kartı (Discussion) bileşenlerini modüler hale getirip ayrı dosyalara taşıyın.
// - Mock bir veri seti oluşturarak tartışma kartlarını dinamik hale getirin ve veri tabanından geliyormuş gibi yapı kurun.
// - Hem React temellerine hem de Tailwind CSS yapısına bağlı kalarak bileşenlerinizi geliştirin.
// - Uygulamanın beklenen çıktısını görmek için public klasöründe yer alan preview.png dosyasını inceleyebilirsiniz.

import { useState } from 'react';
import Discussion from '@/components/Discussion';
import { MOCK_DISCUSSIONS } from '@/data/discussions';

export default function Discussions() {
  const [discussions] = useState(MOCK_DISCUSSIONS);

  return (
    <ul className='discussions divide-y divide-gray-100'>
      {discussions.map((item) => (
        <Discussion key={item.id} discussion={item} />
      ))}
    </ul>
  );
}