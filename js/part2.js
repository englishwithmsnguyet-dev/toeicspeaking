/* ============================================================================
 * TOEIC SPEAKING — PART 02 (Q3–Q4): DESCRIBE A PICTURE
 * Khung chiến thuật 4 bước (tổng hợp giáo trình cô Nguyệt + ETS/IIG + nguồn uy tín)
 * Tích hợp: Phát âm mẫu (TTS), Ngân hàng từ vựng lọc theo chủ đề,
 * 4 Bài mẫu 30 giây tô màu theo bước & Bảng lỗi ngữ pháp / Thang điểm 0–3.
 * ============================================================================ */

(function () {
    'use strict';

    const VOCAB_CATEGORIES = [
        {
            id: 'people',
            label: '1. Miêu tả người',
            items: [
                // Ngoại hình
                { topic: 'Ngoại hình', en: 'tall', ipa: '/tɔːl/', vi: 'cao', ex: 'a tall man standing by the door' },
                { topic: 'Ngoại hình', en: 'short', ipa: '/ʃɔːrt/', vi: 'thấp / ngắn', ex: 'a short boy in a yellow T-shirt' },
                { topic: 'Ngoại hình', en: 'slim', ipa: '/slɪm/', vi: 'mảnh mai', ex: 'a slim woman holding a bag' },
                { topic: 'Ngoại hình', en: 'chubby', ipa: '/ˈtʃʌbi/', vi: 'mũm mĩm', ex: 'a chubby child smiling warmly' },
                { topic: 'Ngoại hình', en: 'young', ipa: '/jʌŋ/', vi: 'trẻ', ex: 'a young woman sitting at a desk' },
                { topic: 'Ngoại hình', en: 'middle-aged', ipa: '/ˌmɪd.əlˈeɪdʒd/', vi: 'trung niên', ex: 'a middle-aged man in a suit' },
                { topic: 'Ngoại hình', en: 'elderly', ipa: '/ˈel.dər.li/', vi: 'lớn tuổi', ex: 'an elderly couple on the sofa' },
                { topic: 'Ngoại hình', en: 'curly hair', ipa: '/ˈkɜːr.li her/', vi: 'tóc xoăn', ex: 'a woman with curly hair' },
                { topic: 'Ngoại hình', en: 'straight hair', ipa: '/streɪt her/', vi: 'tóc thẳng', ex: 'a girl with long straight hair' },
                { topic: 'Ngoại hình', en: 'wavy hair', ipa: '/ˈweɪ.vi her/', vi: 'tóc gợn sóng', ex: 'a woman with dark wavy hair' },
                { topic: 'Ngoại hình', en: 'beard', ipa: '/bɪrd/', vi: 'râu quai nón', ex: 'a man with a grey beard' },
                { topic: 'Ngoại hình', en: 'mustache', ipa: '/ˈmʌs.tæʃ/', vi: 'ria mép', ex: 'an older man with a mustache' },
                { topic: 'Ngoại hình', en: 'glasses', ipa: '/ˈɡlæs.ɪz/', vi: 'kính mắt', ex: 'a man wearing glasses' },
                // Trang phục
                { topic: 'Trang phục', en: 'suit', ipa: '/suːt/', vi: 'bộ vest', ex: 'wearing a dark suit' },
                { topic: 'Trang phục', en: 'dress', ipa: '/dres/', vi: 'váy liền', ex: 'wearing a light pink dress' },
                { topic: 'Trang phục', en: 'jacket', ipa: '/ˈdʒæk.ɪt/', vi: 'áo khoác', ex: 'wearing a casual jacket' },
                { topic: 'Trang phục', en: 'formal clothes', ipa: '/ˈfɔːr.məl kloʊðz/', vi: 'đồ trang trọng', ex: 'dressed in formal clothes' },
                { topic: 'Trang phục', en: 'casual clothes', ipa: '/ˈkæʒ.u.əl kloʊðz/', vi: 'đồ thường ngày', ex: 'wearing casual clothes' },
                { topic: 'Trang phục', en: 'jeans', ipa: '/dʒiːnz/', vi: 'quần jeans', ex: 'wearing blue jeans and sneakers' },
                { topic: 'Trang phục', en: 'sneakers', ipa: '/ˈsniː.kərz/', vi: 'giày thể thao', ex: 'wearing white sneakers' },
                { topic: 'Trang phục', en: 'uniform', ipa: '/ˈjuː.nɪ.fɔːrm/', vi: 'đồng phục', ex: 'wearing a white uniform' },
                { topic: 'Trang phục', en: 'apron', ipa: '/ˈeɪ.prən/', vi: 'tạp dề', ex: 'a waiter wearing a brown apron' },
                { topic: 'Trang phục', en: 'cap', ipa: '/kæp/', vi: 'mũ lưỡi trai', ex: 'a barista in a black cap' },
                { topic: 'Trang phục', en: 'scarf', ipa: '/skɑːrf/', vi: 'khăn quàng', ex: 'wearing a warm scarf' },
                { topic: 'Trang phục', en: 'backpack', ipa: '/ˈbæk.pæk/', vi: 'ba lô', ex: 'carrying a black backpack' },
                { topic: 'Trang phục', en: 'handbag', ipa: '/ˈhænd.bæɡ/', vi: 'túi xách tay', ex: 'carrying a small handbag' },
                // Hành động
                { topic: 'Hành động', en: 'chatting', ipa: '/ˈtʃæt.ɪŋ/', vi: 'trò chuyện / tán gẫu', ex: 'two friends are chatting happily' },
                { topic: 'Hành động', en: 'discussing', ipa: '/dɪˈskʌs.ɪŋ/', vi: 'thảo luận', ex: 'coworkers are discussing a project' },
                { topic: 'Hành động', en: 'holding', ipa: '/ˈhoʊl.dɪŋ/', vi: 'đang cầm', ex: 'holding a cup of coffee' },
                { topic: 'Hành động', en: 'pointing at', ipa: '/ˈpɔɪn.tɪŋ æt/', vi: 'đang chỉ vào', ex: 'pointing at the laptop screen' },
                { topic: 'Hành động', en: 'looking at', ipa: '/ˈlʊk.ɪŋ æt/', vi: 'đang nhìn vào', ex: 'looking at the paper map' },
                { topic: 'Hành động', en: 'taking notes', ipa: '/ˈteɪ.kɪŋ noʊts/', vi: 'ghi chú', ex: 'listening and taking notes' },
                { topic: 'Hành động', en: 'leaning over', ipa: '/ˈliː.nɪŋ ˈoʊ.vər/', vi: 'cúi người qua', ex: 'leaning over the car door' },
                { topic: 'Hành động', en: 'taking a photo', ipa: '/ˈteɪ.kɪŋ ə ˈfoʊ.toʊ/', vi: 'chụp ảnh', ex: 'tourists are taking a photo' },
                // Biểu cảm
                { topic: 'Biểu cảm', en: 'smiling', ipa: '/ˈsmaɪ.lɪŋ/', vi: 'mỉm cười', ex: 'smiling warmly at each other' },
                { topic: 'Biểu cảm', en: 'laughing', ipa: '/ˈlæf.ɪŋ/', vi: 'cười lớn', ex: 'laughing together on the sofa' },
                { topic: 'Biểu cảm', en: 'focused', ipa: '/ˈfoʊ.kəst/', vi: 'tập trung', ex: 'everyone looks very focused' },
                { topic: 'Biểu cảm', en: 'attentive', ipa: '/əˈten.tɪv/', vi: 'chăm chú', ex: 'listening in an attentive way' },
                { topic: 'Biểu cảm', en: 'relaxed', ipa: '/rɪˈlækst/', vi: 'thư thái', ex: 'they look happy and relaxed' },
                { topic: 'Biểu cảm', en: 'confused', ipa: '/kənˈfjuːzd/', vi: 'bối rối', ex: 'the driver looks confused' }
            ]
        },
        {
            id: 'objects',
            label: '2. Miêu tả sự vật',
            items: [
                // Đồ vật
                { topic: 'Đồ vật', en: 'bench', ipa: '/bentʃ/', vi: 'băng ghế dài', ex: 'sitting on a park bench' },
                { topic: 'Đồ vật', en: 'shelf', ipa: '/ʃelf/', vi: 'cái kệ', ex: 'books on a wooden shelf' },
                { topic: 'Đồ vật', en: 'cabinet', ipa: '/ˈkæb.ə.nət/', vi: 'tủ đựng đồ', ex: 'white kitchen cabinets' },
                { topic: 'Đồ vật', en: 'laptop', ipa: '/ˈlæp.tɑːp/', vi: 'máy tính xách tay', ex: 'an open laptop on the desk' },
                { topic: 'Đồ vật', en: 'printer', ipa: '/ˈprɪn.tər/', vi: 'máy in', ex: 'a printer beside the table' },
                { topic: 'Đồ vật', en: 'microphone', ipa: '/ˈmaɪ.krə.foʊn/', vi: 'mi-crô', ex: 'holding a microphone on stage' },
                { topic: 'Đồ vật', en: 'bottle', ipa: '/ˈbɑː.təl/', vi: 'cái chai', ex: 'a water bottle on the table' },
                { topic: 'Đồ vật', en: 'suitcase', ipa: '/ˈsuːt.keɪs/', vi: 'va-li', ex: 'a suitcase next to the chair' },
                { topic: 'Đồ vật', en: 'magazine', ipa: '/ˌmæɡ.əˈziːn/', vi: 'tạp chí', ex: 'reading a magazine' },
                // Hình dạng & Chất liệu
                { topic: 'Hình dạng & Chất liệu', en: 'round', ipa: '/raʊnd/', vi: 'hình tròn', ex: 'a round outdoor table' },
                { topic: 'Hình dạng & Chất liệu', en: 'square', ipa: '/skwer/', vi: 'hình vuông', ex: 'a square wooden table' },
                { topic: 'Hình dạng & Chất liệu', en: 'rectangular', ipa: '/rekˈtæŋ.ɡjə.lər/', vi: 'hình chữ nhật', ex: 'a rectangular conference table' },
                { topic: 'Hình dạng & Chất liệu', en: 'narrow', ipa: '/ˈnær.oʊ/', vi: 'hẹp', ex: 'walking along a narrow path' },
                { topic: 'Hình dạng & Chất liệu', en: 'wooden', ipa: '/ˈwʊd.ən/', vi: 'bằng gỗ', ex: 'a wooden cutting board' },
                { topic: 'Hình dạng & Chất liệu', en: 'metal', ipa: '/ˈmet.əl/', vi: 'kim loại', ex: 'a metal shopping cart' },
                { topic: 'Hình dạng & Chất liệu', en: 'glass', ipa: '/ɡlæs/', vi: 'thủy tinh / kính', ex: 'a large glass building' },
                { topic: 'Hình dạng & Chất liệu', en: 'plastic', ipa: '/ˈplæs.tɪk/', vi: 'nhựa', ex: 'a plastic water bottle' },
                // Vị trí
                { topic: 'Vị trí', en: 'in the center', ipa: '/ɪn ðə ˈsen.tər/', vi: 'ở chính giữa', ex: 'in the center of the picture' },
                { topic: 'Vị trí', en: 'in the corner', ipa: '/ɪn ðə ˈkɔːr.nər/', vi: 'ở góc', ex: 'a plant in the corner' },
                { topic: 'Vị trí', en: 'foreground', ipa: '/ˈfɔːr.ɡraʊnd/', vi: 'tiền cảnh (gần)', ex: 'in the foreground, there is a man' },
                { topic: 'Vị trí', en: 'background', ipa: '/ˈbæk.ɡraʊnd/', vi: 'hậu cảnh (xa)', ex: 'tall trees in the background' },
                { topic: 'Vị trí', en: 'next to', ipa: '/nekst tuː/', vi: 'bên cạnh', ex: 'standing next to the window' },
                { topic: 'Vị trí', en: 'in front of', ipa: '/ɪn frʌnt əv/', vi: 'phía trước', ex: 'in front of the building' },
                { topic: 'Vị trí', en: 'behind', ipa: '/bɪˈhaɪnd/', vi: 'phía sau', ex: 'behind the wooden table' },
                { topic: 'Vị trí', en: 'between', ipa: '/bɪˈtwiːn/', vi: 'ở giữa hai đối tượng', ex: 'a boy walking between his parents' },
                // Trạng thái
                { topic: 'Trạng thái', en: 'open', ipa: '/ˈoʊ.pən/', vi: 'đang mở', ex: 'an open notebook on the desk' },
                { topic: 'Trạng thái', en: 'closed', ipa: '/kloʊzd/', vi: 'đang đóng', ex: 'the window is closed' },
                { topic: 'Trạng thái', en: 'neat', ipa: '/niːt/', vi: 'gọn gàng', ex: 'the room looks clean and neat' },
                { topic: 'Trạng thái', en: 'empty', ipa: '/ˈemp.ti/', vi: 'trống', ex: 'an empty chair near the desk' },
                { topic: 'Trạng thái', en: 'arranged', ipa: '/əˈreɪndʒd/', vi: 'được sắp xếp', ex: 'chairs are arranged in rows' },
                { topic: 'Trạng thái', en: 'displayed', ipa: '/dɪˈspleɪd/', vi: 'được trưng bày', ex: 'clothes are displayed on racks' },
                { topic: 'Trạng thái', en: 'parked', ipa: '/pɑːrkt/', vi: 'đang đỗ xe', ex: 'cars are parked along the street' },
                { topic: 'Trạng thái', en: 'lined up', ipa: '/laɪnd ʌp/', vi: 'xếp thành hàng', ex: 'cups are lined up on the shelf' }
            ]
        },
        {
            id: 'workplace',
            label: '3. Địa điểm làm việc',
            items: [
                // Không gian
                { topic: 'Không gian', en: 'office', ipa: '/ˈɑː.fɪs/', vi: 'văn phòng', ex: 'inside a modern office' },
                { topic: 'Không gian', en: 'meeting room', ipa: '/ˈmiː.tɪŋ ruːm/', vi: 'phòng họp', ex: 'gathered in a meeting room' },
                { topic: 'Không gian', en: 'conference room', ipa: '/ˈkɑːn.fər.əns ruːm/', vi: 'phòng hội nghị', ex: 'seated in a conference room' },
                { topic: 'Không gian', en: 'reception area', ipa: '/rɪˈsep.ʃən ˈer.i.ə/', vi: 'khu lễ tân', ex: 'waiting in the reception area' },
                { topic: 'Không gian', en: 'cubicle', ipa: '/ˈkjuː.bɪ.kəl/', vi: 'ô bàn làm việc', ex: 'working in a cubicle' },
                { topic: 'Không gian', en: 'break room', ipa: '/breɪk ruːm/', vi: 'phòng nghỉ', ex: 'talking in the break room' },
                { topic: 'Không gian', en: 'glass partition', ipa: '/ɡlæs pɑːrˈtɪʃ.ən/', vi: 'vách kính ngăn', ex: 'offices with glass partitions' },
                // Thiết bị
                { topic: 'Thiết bị', en: 'monitor', ipa: '/ˈmɑː.nə.tər/', vi: 'màn hình máy tính', ex: 'two monitors on the desk' },
                { topic: 'Thiết bị', en: 'scanner', ipa: '/ˈskæn.ər/', vi: 'máy quét', ex: 'a scanner next to the printer' },
                { topic: 'Thiết bị', en: 'folder', ipa: '/ˈfoʊl.dər/', vi: 'bìa hồ sơ', ex: 'holding a blue folder' },
                { topic: 'Thiết bị', en: 'document tray', ipa: '/ˈdɑːk.jə.mənt treɪ/', vi: 'khay tài liệu', ex: 'papers in the document tray' },
                { topic: 'Thiết bị', en: 'projector', ipa: '/prəˈdʒek.tər/', vi: 'máy chiếu', ex: 'a projector on the table' },
                { topic: 'Thiết bị', en: 'whiteboard', ipa: '/ˈwaɪt.bɔːrd/', vi: 'bảng trắng', ex: 'pointing at the whiteboard' },
                { topic: 'Thiết bị', en: 'headset', ipa: '/ˈhed.set/', vi: 'tai nghe kèm mic', ex: 'wearing a headset at work' },
                { topic: 'Thiết bị', en: 'keyboard', ipa: '/ˈkiː.bɔːrd/', vi: 'bàn phím', ex: 'typing on a keyboard' },
                { topic: 'Thiết bị', en: 'coffee machine', ipa: '/ˈkɑː.fi məˈʃiːn/', vi: 'máy pha cà phê', ex: 'standing near the coffee machine' },
                // Hành động
                { topic: 'Hành động', en: 'typing', ipa: '/ˈtaɪ.pɪŋ/', vi: 'gõ phím', ex: 'a man is typing on a laptop' },
                { topic: 'Hành động', en: 'attending a meeting', ipa: '/əˈten.dɪŋ ə ˈmiː.tɪŋ/', vi: 'tham dự cuộc họp', ex: 'colleagues are attending a meeting' },
                { topic: 'Hành động', en: 'giving a presentation', ipa: '/ˈɡɪv.ɪŋ ə ˌprez.ənˈteɪ.ʃən/', vi: 'thuyết trình', ex: 'she is giving a presentation' },
                { topic: 'Hành động', en: 'making a phone call', ipa: '/ˈmeɪ.kɪŋ ə foʊn kɔːl/', vi: 'gọi điện thoại', ex: 'he is making a phone call' },
                { topic: 'Hành động', en: 'organizing documents', ipa: '/ˈɔːr.ɡə.naɪ.zɪŋ ˈdɑːk.jə.mənts/', vi: 'sắp xếp tài liệu', ex: 'organizing documents on the desk' },
                { topic: 'Hành động', en: 'shaking hands', ipa: '/ˈʃeɪ.kɪŋ hændz/', vi: 'bắt tay', ex: 'two coworkers are shaking hands' }
            ]
        },
        {
            id: 'entertainment',
            label: '4. Chủ đề giải trí',
            items: [
                // Địa điểm
                { topic: 'Địa điểm', en: 'movie theater', ipa: '/ˈmuː.vi ˈθiː.ə.tər/', vi: 'rạp chiếu phim', ex: 'outside a movie theater' },
                { topic: 'Địa điểm', en: 'concert hall', ipa: '/ˈkɑːn.sɜːrt hɔːl/', vi: 'nhà hát hòa nhạc', ex: 'sitting in a concert hall' },
                { topic: 'Địa điểm', en: 'museum', ipa: '/mjuˈziː.əm/', vi: 'bảo tàng', ex: 'visiting an art museum' },
                { topic: 'Địa điểm', en: 'gallery', ipa: '/ˈɡæl.ər.i/', vi: 'phòng trưng bày', ex: 'looking at paintings in a gallery' },
                { topic: 'Địa điểm', en: 'exhibition', ipa: '/ˌek.səˈbɪʃ.ən/', vi: 'triển lãm', ex: 'walking through an exhibition' },
                { topic: 'Địa điểm', en: 'stadium', ipa: '/ˈsteɪ.di.əm/', vi: 'sân vận động', ex: 'a crowded sports stadium' },
                { topic: 'Địa điểm', en: 'café', ipa: '/kæˈfeɪ/', vi: 'quán cà phê', ex: 'sitting at a cozy café' },
                // Hoạt động
                { topic: 'Hoạt động', en: 'dining out', ipa: '/ˈdaɪ.nɪŋ aʊt/', vi: 'dùng bữa ngoài', ex: 'a couple is dining out' },
                { topic: 'Hoạt động', en: 'playing the violin', ipa: '/ˈpleɪ.ɪŋ ðə ˌvaɪ.əˈlɪn/', vi: 'chơi đàn vĩ cầm', ex: 'a man is playing the violin' },
                { topic: 'Hoạt động', en: 'sunbathing', ipa: '/ˈsʌn.beɪ.ðɪŋ/', vi: 'tắm nắng', ex: 'relaxing and sunbathing on the beach' },
                { topic: 'Hoạt động', en: 'browsing', ipa: '/ˈbraʊ.zɪŋ/', vi: 'xem hàng', ex: 'browsing clothes in a store' },
                { topic: 'Hoạt động', en: 'clapping', ipa: '/ˈklæp.ɪŋ/', vi: 'vỗ tay', ex: 'the audience is clapping' },
                // Đồ vật
                { topic: 'Đồ vật', en: 'guitar', ipa: '/ɡɪˈtɑːr/', vi: 'đàn ghi-ta', ex: 'playing an acoustic guitar' },
                { topic: 'Đồ vật', en: 'sunglasses', ipa: '/ˈsʌn.ɡlæs.ɪz/', vi: 'kính râm', ex: 'wearing sunglasses outdoors' },
                { topic: 'Đồ vật', en: 'umbrella', ipa: '/ʌmˈbrel.ə/', vi: 'cái ô / dù', ex: 'holding an umbrella on the street' },
                { topic: 'Đồ vật', en: 'camera', ipa: '/ˈkæm.rə/', vi: 'máy ảnh', ex: 'carrying a camera around her neck' },
                // Không khí
                { topic: 'Không khí', en: 'lively', ipa: '/ˈlaɪv.li/', vi: 'sống động', ex: 'a lively outdoor street' },
                { topic: 'Không khí', en: 'crowded', ipa: '/ˈkraʊ.dɪd/', vi: 'đông đúc', ex: 'the café looks quite crowded' },
                { topic: 'Không khí', en: 'peaceful', ipa: '/ˈpiːs.fəl/', vi: 'yên bình', ex: 'a peaceful afternoon in the park' },
                { topic: 'Không khí', en: 'colorful', ipa: '/ˈkʌl.ər.fəl/', vi: 'đầy màu sắc', ex: 'wearing colorful outfits' }
            ]
        },
        {
            id: 'travel',
            label: '5. Chủ đề du lịch',
            items: [
                // Địa điểm
                { topic: 'Địa điểm', en: 'airport', ipa: '/ˈer.pɔːrt/', vi: 'sân bay', ex: 'walking inside the airport' },
                { topic: 'Địa điểm', en: 'train station', ipa: '/treɪn ˈsteɪ.ʃən/', vi: 'nhà ga xe lửa', ex: 'waiting at a train station' },
                { topic: 'Địa điểm', en: 'bus terminal', ipa: '/bʌs ˈtɜːr.mə.nəl/', vi: 'bến xe buýt', ex: 'crowded bus terminal' },
                { topic: 'Địa điểm', en: 'ticket counter', ipa: '/ˈtɪk.ɪt ˈkaʊn.tər/', vi: 'quầy bán vé', ex: 'lining up at the ticket counter' },
                { topic: 'Địa điểm', en: 'landmark', ipa: '/ˈlænd.mɑːrk/', vi: 'địa danh nổi tiếng', ex: 'taking photos of a landmark' },
                { topic: 'Địa điểm', en: 'temple', ipa: '/ˈtem.pəl/', vi: 'ngôi đền / chùa', ex: 'inside an ancient temple' },
                // Phương tiện & Hành lý
                { topic: 'Phương tiện & Hành lý', en: 'cruise ship', ipa: '/kruːz ʃɪp/', vi: 'tàu du lịch', ex: 'a cruise ship on the sea' },
                { topic: 'Phương tiện & Hành lý', en: 'ferry', ipa: '/ˈfer.i/', vi: 'chiếc phà', ex: 'passengers boarding a ferry' },
                { topic: 'Phương tiện & Hành lý', en: 'luggage', ipa: '/ˈlʌɡ.ɪdʒ/', vi: 'hành lý', ex: 'carrying luggage to the gate' },
                { topic: 'Phương tiện & Hành lý', en: 'boarding pass', ipa: '/ˈbɔːr.dɪŋ pæs/', vi: 'thẻ lên máy bay', ex: 'holding a boarding pass' },
                { topic: 'Phương tiện & Hành lý', en: 'passport', ipa: '/ˈpæs.pɔːrt/', vi: 'hộ chiếu', ex: 'showing her passport' },
                // Hoạt động
                { topic: 'Hoạt động', en: 'sightseeing', ipa: '/ˈsaɪt.siː.ɪŋ/', vi: 'ngắm cảnh', ex: 'tourists are going sightseeing' },
                { topic: 'Hoạt động', en: 'checking in', ipa: '/ˈtʃek.ɪŋ ɪn/', vi: 'làm thủ tục nhận phòng', ex: 'checking in at the hotel' },
                { topic: 'Hoạt động', en: 'souvenir', ipa: '/ˌsuː.vəˈnɪr/', vi: 'quà lưu niệm', ex: 'buying souvenirs at a shop' },
                { topic: 'Hoạt động', en: 'asking for directions', ipa: '/ˈæs.kɪŋ fər dəˈrek.ʃənz/', vi: 'hỏi đường', ex: 'she is asking for directions' },
                { topic: 'Hoạt động', en: 'hiking', ipa: '/ˈhaɪ.kɪŋ/', vi: 'đi bộ đường dài', ex: 'friends are hiking in the mountains' },
                { topic: 'Hoạt động', en: 'campfire', ipa: '/ˈkæmp.faɪər/', vi: 'lửa trại', ex: 'sitting around a campfire' },
                // Đồ vật & Không khí
                { topic: 'Đồ vật', en: 'guidebook', ipa: '/ˈɡaɪd.bʊk/', vi: 'sách hướng dẫn', ex: 'reading a travel guidebook' },
                { topic: 'Đồ vật', en: 'sunscreen', ipa: '/ˈsʌn.skriːn/', vi: 'kem chống nắng', ex: 'a bottle of sunscreen' },
                { topic: 'Không khí', en: 'scenic', ipa: '/ˈsiː.nɪk/', vi: 'cảnh đẹp', ex: 'a scenic mountain view' },
                { topic: 'Không khí', en: 'sunny', ipa: '/ˈsʌn.i/', vi: 'có nắng', ex: 'a bright and sunny afternoon' },
                { topic: 'Không khí', en: 'popular', ipa: '/ˈpɑː.pjə.lər/', vi: 'phổ biến / đông khách', ex: 'a popular tourist attraction' }
            ]
        }
    ];

    const SAMPLE_ANSWERS = [
        {
            id: 'office',
            icon: '🏢',
            img: 'media/part2/p2_sample_office.jpg',
            title: 'Chủ đề 1: Văn phòng / Họp nhóm (Office Meeting)',
            timeEst: '~28 giây • ~66 từ',
            segments: [
                { step: 1, label: 'B1', en: 'This picture seems to have been taken in a modern office.' },
                { step: 2, label: 'B2', en: 'At the center of the picture, I can see a small group of co-workers wearing formal business attire gathered around a wooden desk.' },
                { step: 3, label: 'B3', en: 'One man is pointing at a laptop screen while explaining something, and the women next to him are listening carefully and taking notes. In the background, there are other desks, monitors, and large glass windows.' },
                { step: 4, label: 'B4', en: 'Overall, it looks like a productive and focused team meeting.' }
            ],
            vi: 'Bức ảnh này có vẻ được chụp trong một văn phòng hiện đại. Ở chính giữa ảnh, tôi thấy một nhóm nhỏ đồng nghiệp mặc trang phục công sở lịch sự đang tụ họp quanh một chiếc bàn gỗ. Một người đàn ông đang chỉ vào màn hình laptop để giải thích điều gì đó, còn các cô gái bên cạnh chăm chú lắng nghe và ghi chép. Ở phía sau có thêm bàn làm việc, màn hình máy tính và cửa kính lớn. Nhìn chung, có vẻ đây là một buổi họp nhóm hiệu quả và tập trung.'
        },
        {
            id: 'outdoor',
            icon: '🌳',
            img: 'media/part2/p2_sample_outdoor.jpg',
            title: 'Chủ đề 2: Đường phố ngoài trời (Busy City Street)',
            timeEst: '~28 giây • ~64 từ',
            segments: [
                { step: 1, label: 'B1', en: 'This photo shows a scene outdoors on a lively city street during the daytime.' },
                { step: 2, label: 'B2', en: 'The first thing I notice is two pedestrians dressed in casual clothes walking along the sidewalk in the foreground.' },
                { step: 3, label: 'B3', en: 'They are carrying shopping bags and smiling at each other. On the right side of the picture, a man is waiting near a crosswalk. In the background, tall buildings, green trees, and several cars are visible under a clear sky.' },
                { step: 4, label: 'B4', en: 'From this picture, I get the feeling that the weather is pleasant and everyone is having a relaxing afternoon.' }
            ],
            vi: 'Bức ảnh mô tả một khung cảnh ngoài trời trên con phố nhộn nhịp vào ban ngày. Điều đầu tiên tôi chú ý là hai người đi bộ mặc đồ thường ngày đang bước dọc vỉa hè ở phía trước. Họ đang xách túi mua sắm và mỉm cười với nhau. Bên phải bức ảnh, một người đàn ông đang đứng chờ gần vạch kẻ đường. Ở hậu cảnh là các tòa nhà cao tầng, cây xanh và vài chiếc ô tô dưới bầu trời quang đãng. Từ bức tranh này, tôi cảm thấy thời tiết rất dễ chịu và mọi người đang có một buổi chiều thư thái.'
        },
        {
            id: 'restaurant',
            icon: '☕',
            img: 'media/part2/p2_sample_restaurant.jpg',
            title: 'Chủ đề 3: Nhà hàng / Quán cà phê (Restaurant & Café)',
            timeEst: '~27 giây • ~63 từ',
            segments: [
                { step: 1, label: 'B1', en: 'It looks like this is a picture of a cozy restaurant.' },
                { step: 2, label: 'B2', en: 'In the center, there is a couple sitting across from each other at a small wooden table, and a waiter wearing an apron is standing beside them.' },
                { step: 3, label: 'B3', en: 'The waiter is serving a dish while the customers are smiling and looking at the menu. In the background, several other guests are having conversations near a warmly lit counter.' },
                { step: 4, label: 'B4', en: 'It seems like they are enjoying their meal, and the restaurant is quite popular.' }
            ],
            vi: 'Có vẻ như đây là bức ảnh chụp một nhà hàng ấm cúng. Ở giữa khung hình, một cặp đôi đang ngồi đối diện nhau bên chiếc bàn gỗ nhỏ, và một nhân viên phục vụ đeo tạp dề đứng ngay bên cạnh. Người phục vụ đang bưng món ăn lên trong khi khách hàng mỉm cười và xem thực đơn. Ở phía sau, vài vị khách khác đang trò chuyện gần quầy pha chế có ánh đèn ấm áp. Có vẻ họ đang rất thích bữa ăn và nhà hàng này khá đông khách.'
        },
        {
            id: 'shop',
            icon: '🛍️',
            img: 'media/part2/p2_sample_shop.jpg',
            title: 'Chủ đề 4: Cửa hàng / Siêu thị (Retail Shop)',
            timeEst: '~28 giây • ~65 từ',
            segments: [
                { step: 1, label: 'B1', en: 'This picture seems to have been taken inside a spacious retail store.' },
                { step: 2, label: 'B2', en: 'In the foreground on the left, there is a young woman with a shoulder bag standing right in front of a clothing rack.' },
                { step: 3, label: 'B3', en: 'She is holding up a jacket to examine it closely. Next to her, a shopping cart is partly filled with items. In the background, long rows of shelves are neatly stocked with merchandise, and other shoppers are browsing around.' },
                { step: 4, label: 'B4', en: 'Overall, the store looks well-organized, and she might be shopping for the weekend.' }
            ],
            vi: 'Bức ảnh này có vẻ được chụp bên trong một cửa hàng bán lẻ rộng rãi. Ở tiền cảnh bên trái, có một cô gái trẻ đeo túi xách vai đang đứng ngay trước giá treo quần áo. Cô ấy đang cầm một chiếc áo khoác lên để xem kỹ. Bên cạnh cô ấy là một chiếc xe đẩy có sẵn vài món đồ. Ở phía sau, những dãy kệ dài được xếp đầy hàng hóa gọn gàng và các khách mua sắm khác đang đi dạo xem đồ. Nhìn chung, cửa hàng rất ngăn nắp và có thể cô ấy đang mua sắm cho dịp cuối tuần.'
        }
    ];

    const IIG_PICTURES = [
        {
            id: 1,
            label: 'TRANH 01',
            title: 'Gia đình cùng nấu ăn trong bếp',
            img: 'media/part2/p2_pic_1.jpg',
            analysis: [
                'Gia đình 4 người trong bếp (a family of four in the kitchen).',
                'Bố & bé trai bên trái, mẹ & bé gái bên cạnh (a man and a boy / a woman and a girl).',
                'Cắt bánh mì, thái rau xanh (cutting bread, chopping vegetables); phía sau có tủ lạnh trắng, kệ bếp.',
                'Không khí vui vẻ, ấm cúng (warm family time).'
            ],
            hints: [
                [
                    { en: 'The picture shows a family of four cooking in a bright kitchen.', vi: 'Bức ảnh cho thấy một gia đình 4 người đang nấu ăn trong căn bếp sáng sủa.' },
                    { en: 'This is a picture of a family preparing a meal together.', vi: 'Đây là bức ảnh về một gia đình cùng nhau chuẩn bị bữa ăn.' },
                    { en: 'The picture captures a moment of parents helping their children cook.', vi: 'Bức ảnh ghi lại khoảnh khắc bố mẹ giúp các con nấu ăn.' }
                ],
                [
                    { en: 'I can see a man and a little boy standing on the left.', vi: 'Tôi thấy một người đàn ông và một bé trai đứng bên trái.' },
                    { en: 'Next to them, a woman and her daughter are standing together.', vi: 'Bên cạnh họ, một người phụ nữ và con gái đang đứng cùng nhau.' },
                    { en: 'One of the children is in a yellow T-shirt cutting bread, while the other is chopping vegetables.', vi: 'Một bé mặc áo thun vàng đang cắt bánh mì, trong khi bé còn lại thái rau.' }
                ],
                [
                    { en: 'In the center of the picture, there is a wooden cutting board with bread and cucumbers.', vi: 'Ở giữa bức ảnh có một cái thớt gỗ với bánh mì và dưa leo.' },
                    { en: 'In the background, I can see a white refrigerator and wooden shelves.', vi: 'Ở hậu cảnh, tôi thấy một chiếc tủ lạnh trắng và kệ gỗ.' },
                    { en: 'They appear to be working happily together in the kitchen.', vi: 'Họ dường như đang vui vẻ làm việc cùng nhau trong bếp.' }
                ],
                [
                    { en: 'It seems like everyone is enjoying their family time.', vi: 'Có vẻ như mọi người đều đang tận hưởng thời gian bên gia đình.' },
                    { en: 'The atmosphere seems very warm and cheerful.', vi: 'Bầu không khí có vẻ rất ấm áp và vui vẻ.' },
                    { en: 'Overall, it looks like a pleasant weekend morning at home.', vi: 'Nhìn chung, trông giống như một buổi sáng cuối tuần dễ chịu ở nhà.' }
                ]
            ],
            midSample: [
                { step: 1, label: 'B1', en: 'This picture shows a family of four in a bright kitchen.' },
                { step: 2, label: 'B2', en: 'On the left, a man and a little boy are standing at the table. Next to them, a woman and her daughter are standing together.' },
                { step: 3, label: 'B3', en: 'The father is helping his son cut bread, and the mother is helping the girl cut green vegetables. In the background, I can see a white refrigerator and wooden shelves.' },
                { step: 4, label: 'B4', en: 'Overall, they all look very happy and relaxed while preparing a meal together.' }
            ],
            band100: 'This is a picture of a family in the kitchen. There are four people in the picture. In the middle, a man and a boy are cutting bread on the table. Next to them, a woman and a girl are cutting some green vegetables. In the background, I can see a white refrigerator and some shelves. They all look very happy together.',
            band160Html: 'This picture captures a family of four happily <u><strong>bonding over</strong></u> preparing a meal in a brightly lit kitchen. <u><strong>In the foreground</strong></u>, a man and his young son are focusing on slicing a loaf of bread on a wooden cutting board. <u><strong>Adjacent to them</strong></u>, a woman is guiding her daughter as they chop some cucumbers. In the background, kitchen cabinets and a refrigerator are visible, making the space look clean and organized. Overall, the <u><strong>warm and harmonious atmosphere</strong></u> suggests they are enjoying quality family time.',
            band160Text: 'This picture captures a family of four happily bonding over preparing a meal in a brightly lit kitchen. In the foreground, a man and his young son are focusing on slicing a loaf of bread on a wooden cutting board. Adjacent to them, a woman is guiding her daughter as they chop some cucumbers. In the background, kitchen cabinets and a refrigerator are visible, making the space look clean and organized. Overall, the warm and harmonious atmosphere suggests they are enjoying quality family time.',
            vocab: [
                { en: 'Bonding over (+ V-ing)', vi: 'Kết nối/gắn kết thông qua việc gì đó.' },
                { en: 'In the foreground', vi: 'Ở cận cảnh (phía trước)' },
                { en: 'Adjacent to them', vi: 'Ngay bên cạnh/kế bên' },
                { en: 'Warm and harmonious atmosphere', vi: 'Bầu không khí ấm áp và hòa thuận' }
            ]
        },
        {
            id: 2,
            label: 'TRANH 02',
            title: 'Tiệc cưới ngoài trời trên bãi biển',
            img: 'media/part2/p2_pic_2.jpg',
            analysis: [
                'Lễ cưới ngoài trời trên bãi biển (an outdoor wedding on a beach).',
                'Cổng gỗ phủ vải trắng ở trung tâm (a wedding arch with white cloth).',
                'Hai hàng ghế trắng trên cát; phía sau có biển xanh, trời trong, thuyền nhỏ.',
                'Thời tiết nắng đẹp, khung cảnh yên bình và lãng mạn.'
            ],
            hints: [
                [
                    { en: 'The picture shows an outdoor wedding setup on a sunny beach.', vi: 'Bức ảnh cho thấy khung cảnh lễ cưới ngoài trời trên bãi biển đầy nắng.' },
                    { en: 'This is a picture of a beach ceremony venue.', vi: 'Đây là bức ảnh về địa điểm tổ chức lễ cưới trên biển.' },
                    { en: 'This picture seems to have been taken at a seaside resort.', vi: 'Bức ảnh có vẻ được chụp tại một khu nghỉ dưỡng ven biển.' }
                ],
                [
                    { en: 'The most noticeable object is a wooden wedding arch covered with white cloth.', vi: 'Vật thể nổi bật nhất là cổng cưới bằng gỗ phủ vải trắng.' },
                    { en: 'There are several white chairs arranged in rows on the sand.', vi: 'Có nhiều ghế trắng được xếp thành hàng trên cát.' },
                    { en: 'I can see heart-shaped signs placed on some of the chairs.', vi: 'Tôi thấy các biển trang trí hình trái tim gắn trên một số ghế.' }
                ],
                [
                    { en: 'In the center of the picture, the arch stands facing the blue ocean.', vi: 'Ở giữa bức ảnh, cổng cưới hướng ra đại dương xanh.' },
                    { en: 'On the left and right sides, rows of chairs are lined up symmetrically.', vi: 'Ở bên trái và bên phải, các hàng ghế được xếp đối xứng.' },
                    { en: 'In the background, a small boat is visible on the calm sea under a clear sky.', vi: 'Ở hậu cảnh, có một con thuyền nhỏ trên mặt biển êm dưới bầu trời trong.' }
                ],
                [
                    { en: 'It seems like the wedding ceremony is about to begin.', vi: 'Có vẻ như lễ cưới sắp sửa bắt đầu.' },
                    { en: 'The atmosphere seems peaceful and romantic.', vi: 'Bầu không khí có vẻ yên bình và lãng mạn.' },
                    { en: 'Overall, it looks like a lovely, sunny day at the beach.', vi: 'Nhìn chung, trông giống một ngày nắng đẹp tuyệt vời bên bãi biển.' }
                ]
            ],
            midSample: [
                { step: 1, label: 'B1', en: 'This picture seems to have been taken at an outdoor wedding on a beach.' },
                { step: 2, label: 'B2', en: 'At the center, there is a wooden wedding arch covered with white cloth.' },
                { step: 3, label: 'B3', en: 'On both sides, many white chairs are neatly arranged on the sand. In the background, I can see the calm blue sea, a small boat, and a clear sky with some palm trees.' },
                { step: 4, label: 'B4', en: 'Overall, the weather looks sunny and lovely, making the place feel peaceful and romantic.' }
            ],
            band100: 'This is a picture of a beach. In the middle, there is a wedding arch with white cloth. On the left and on the right, there are many white chairs on the sand. In the background, I can see the blue sea and a small boat. The weather is very nice and sunny.',
            band160Html: 'This picture depicts an outdoor wedding setup on a beautiful beach. In the center, an elegant wooden arch <u><strong>draped with white fabric</strong></u> serves as the main focal point. <u><strong>Symmetrically arranged on both sides</strong></u> are rows of white wooden chairs set on the sand, some of which are <u><strong>adorned with</strong></u> heart-shaped signs. In the background, the calm turquoise sea meets a clear blue sky, with a small boat visible in the distance. Overall, the scene <u><strong>exudes a serene and romantic atmosphere.</strong></u>',
            band160Text: 'This picture depicts an outdoor wedding setup on a beautiful beach. In the center, an elegant wooden arch draped with white fabric serves as the main focal point. Symmetrically arranged on both sides are rows of white wooden chairs set on the sand, some of which are adorned with heart-shaped signs. In the background, the calm turquoise sea meets a clear blue sky, with a small boat visible in the distance. Overall, the scene exudes a serene and romantic atmosphere.',
            vocab: [
                { en: 'Draped with white fabric', vi: 'Được phủ/chăng bằng vải trắng' },
                { en: 'Symmetrically arranged on both sides', vi: 'Được sắp xếp đối xứng hai bên' },
                { en: 'Adorned with...', vi: 'Được trang trí bằng...' },
                { en: 'Exudes a serene and romantic atmosphere', vi: 'Toát lên một bầu không khí thanh bình và lãng mạn' }
            ]
        },
        {
            id: 3,
            label: 'TRANH 03',
            title: 'Hai người phụ nữ xem bản đồ bên ô tô',
            img: 'media/part2/p2_pic_3.jpg',
            analysis: [
                'Ngoài trời, bên cạnh chiếc ô tô màu cam (next to an orange car).',
                'Cô gái trẻ ngồi ghế lái, một phụ nữ lớn tuổi hơn đứng bên ngoài.',
                'Cùng xem bản đồ giấy lớn, người đứng cúi người chỉ đường.',
                'Có thể họ đang bị lạc hoặc hỏi đường (asking for directions).'
            ],
            hints: [
                [
                    { en: 'The picture shows two women outdoors next to an orange car.', vi: 'Bức ảnh cho thấy hai người phụ nữ ở ngoài trời bên cạnh chiếc xe màu cam.' },
                    { en: 'This is a picture of two people looking at a paper map.', vi: 'Đây là bức ảnh về hai người đang cùng xem bản đồ giấy.' },
                    { en: 'The picture captures a moment of someone asking for directions.', vi: 'Bức ảnh ghi lại khoảnh khắc ai đó đang hỏi đường.' }
                ],
                [
                    { en: 'I can see a young woman sitting in the driver’s seat.', vi: 'Tôi thấy một cô gái trẻ đang ngồi ở ghế lái.' },
                    { en: 'Another woman dressed in a light jacket is standing outside.', vi: 'Một người phụ nữ khác mặc áo khoác sáng màu đang đứng bên ngoài.' },
                    { en: 'One of the women is looking up curiously, while the other is leaning over the car door.', vi: 'Một người nhìn lên tò mò, trong khi người kia cúi người qua cửa xe.' }
                ],
                [
                    { en: 'In the center of the picture, both women are holding a large paper map.', vi: 'Ở giữa bức ảnh, cả hai người đều đang cầm một tấm bản đồ giấy lớn.' },
                    { en: 'Next to the car, the older woman is pointing at a route on the map.', vi: 'Bên cạnh xe, người phụ nữ lớn tuổi đang chỉ vào một tuyến đường trên bản đồ.' },
                    { en: 'They appear to be discussing directions together.', vi: 'Họ dường như đang cùng nhau thảo luận về đường đi.' }
                ],
                [
                    { en: 'It seems like the driver is lost and needs help.', vi: 'Có vẻ như người lái xe bị lạc và cần giúp đỡ.' },
                    { en: 'They might be friends on a road trip or strangers asking the way.', vi: 'Họ có thể là bạn đang đi phượt hoặc người lạ đang hỏi đường.' },
                    { en: 'Overall, it looks like a brief stop to check the route.', vi: 'Nhìn chung, trông giống như một lần dừng ngắn để xem lại tuyến đường.' }
                ]
            ],
            midSample: [
                { step: 1, label: 'B1', en: 'This photo shows two women outdoors next to an orange car.' },
                { step: 2, label: 'B2', en: 'A young woman is sitting in the driver’s seat, and another woman is standing right outside the car door.' },
                { step: 3, label: 'B3', en: 'The woman outside is leaning over and pointing at a large paper map. They are both looking at the map closely and talking to each other.' },
                { step: 4, label: 'B4', en: 'It seems like the driver is lost and asking the other woman for directions.' }
            ],
            band100: 'This is a picture of two women and a car. One woman is sitting inside the orange car and holding a map. The other woman is standing outside and leaning forward. They are looking at the map together. They look like they are lost.',
            band160Html: 'This image captures an interaction between two women next to an orange vehicle. In the foreground, a young woman is sitting in the driver\'s seat, looking up with a somewhat <u><strong>perplexed expression</strong></u>. Another woman is standing outside, <u><strong>leaning over</strong></u> the car door to point at a large paper map they are both holding. They appear to be <u><strong>discussing directions</strong></u> or trying to find a route. The close-up shot emphasizes their focused expressions, suggesting they might be lost.',
            band160Text: 'This image captures an interaction between two women next to an orange vehicle. In the foreground, a young woman is sitting in the driver\'s seat, looking up with a somewhat perplexed expression. Another woman is standing outside, leaning over the car door to point at a large paper map they are both holding. They appear to be discussing directions or trying to find a route. The close-up shot emphasizes their focused expressions, suggesting they might be lost.',
            vocab: [
                { en: 'Perplexed expression', vi: 'Biểu cảm bối rối, ngơ ngác' },
                { en: 'Leaning over the car door', vi: 'Cúi người/rướn người qua cửa xe ô tô' },
                { en: 'Discussing directions', vi: 'Thảo luận về phương hướng đường đi' }
            ]
        },
        {
            id: 4,
            label: 'TRANH 04',
            title: 'Thảo luận nhóm trong văn phòng hiện đại',
            img: 'media/part2/p2_pic_4.jpg',
            analysis: [
                'Buổi họp nhóm trong văn phòng hiện đại (modern office).',
                'Phụ nữ tóc vàng ngồi giữa, nam đeo kính bên trái cầm laptop.',
                'Cô ấy đang nói và ra hiệu tay; đồng nghiệp lắng nghe; sau có vách kính & cây xanh.',
                'Không khí làm việc tập trung, hợp tác (collaborative meeting).'
            ],
            hints: [
                [
                    { en: 'The picture shows a group discussion inside a modern office.', vi: 'Bức ảnh cho thấy một buổi thảo luận nhóm trong văn phòng hiện đại.' },
                    { en: 'This is a picture of a business team meeting.', vi: 'Đây là bức ảnh về một cuộc họp nhóm công ty.' },
                    { en: 'This picture seems to have been taken in a bright workplace.', vi: 'Bức ảnh có vẻ được chụp trong một nơi làm việc sáng sủa.' }
                ],
                [
                    { en: 'There are several people sitting around the meeting area.', vi: 'Có vài người đang ngồi quanh khu vực họp.' },
                    { en: 'A woman with blonde hair is speaking and moving her hands.', vi: 'Một phụ nữ tóc vàng đang nói và khua tay diễn đạt.' },
                    { en: 'A man wearing glasses is sitting with an open laptop in front of him.', vi: 'Một người đàn ông đeo kính đang ngồi với chiếc laptop mở trước mặt.' }
                ],
                [
                    { en: 'In the center of the picture, the blonde woman is leading the conversation.', vi: 'Ở giữa bức ảnh, cô gái tóc vàng đang dẫn dắt cuộc trò chuyện.' },
                    { en: 'On the left side, a male colleague is listening carefully.', vi: 'Ở bên trái, một đồng nghiệp nam đang chăm chú lắng nghe.' },
                    { en: 'In the background, there are glass partitions and green potted plants.', vi: 'Ở hậu cảnh có vách kính và những chậu cây xanh.' }
                ],
                [
                    { en: 'They might be co-workers planning a new project.', vi: 'Họ có thể là đồng nghiệp đang lên kế hoạch cho dự án mới.' },
                    { en: 'Everyone seems to be focused on the discussion.', vi: 'Mọi người dường như đều tập trung vào buổi thảo luận.' },
                    { en: 'Overall, it looks like a productive and collaborative meeting.', vi: 'Nhìn chung, đây trông như một buổi họp hiệu quả và hợp tác.' }
                ]
            ],
            midSample: [
                { step: 1, label: 'B1', en: 'It looks like this is a picture of a group meeting in a modern office.' },
                { step: 2, label: 'B2', en: 'In the middle, a woman with blonde hair is sitting on a sofa and talking to her team.' },
                { step: 3, label: 'B3', en: 'She is moving her hands while explaining something. On the left, a man wearing glasses is holding a laptop and listening carefully, while other co-workers look at her. In the background, there are glass walls and green plants.' },
                { step: 4, label: 'B4', en: 'Overall, everyone seems focused and they are having a good discussion.' }
            ],
            band100: 'This is a picture of a business meeting. There are many people in the room. In the middle, a woman is talking and gesturing with her hands. A man on the left is looking at her and he has a laptop. In the background, there are other people listening.',
            band160Html: 'This picture <u><strong>portrays</strong></u> a dynamic group discussion inside a modern office setting. In the center, a woman with blonde hair is actively speaking and <u><strong>gesturing with her hands</strong></u> to emphasize her point. To her left, a man wearing glasses sits on a couch with a laptop open in front of him, <u><strong>listening attentively</strong></u>. Other team members are scattered around the room, engaged in the conversation. The office looks contemporary with glass partitions and potted plants in the background, creating a professional yet <u><strong>collaborative environment</strong></u>.',
            band160Text: 'This picture portrays a dynamic group discussion inside a modern office setting. In the center, a woman with blonde hair is actively speaking and gesturing with her hands to emphasize her point. To her left, a man wearing glasses sits on a couch with a laptop open in front of him, listening attentively. Other team members are scattered around the room, engaged in the conversation. The office looks contemporary with glass partitions and potted plants in the background, creating a professional yet collaborative environment.',
            vocab: [
                { en: 'Gesturing with her hands', vi: 'Cử chỉ/khua tay khi nói' },
                { en: 'Listening attentively', vi: 'Lắng nghe một cách chăm chú' },
                { en: 'Collaborative environment', vi: 'Môi trường mang tính hợp tác cao' }
            ]
        },
        {
            id: 5,
            label: 'TRANH 05',
            title: 'Gia đình đi dạo trong khu vườn xanh',
            img: 'media/part2/p2_pic_5.jpg',
            analysis: [
                'Gia đình 3 người trong khu vườn xanh, góc chụp từ phía sau.',
                'Bố mẹ đội mũ, mặc đồ mùa hè, dắt bé trai ở giữa.',
                'Nắm tay đi dạo trên lối sỏi; hai bên cây xanh; xa có nhà kính mái vòm.',
                'Buổi đi chơi cuối tuần yên bình, nắng đẹp.'
            ],
            hints: [
                [
                    { en: 'The picture shows a family walking outdoors in a green garden.', vi: 'Bức ảnh cho thấy một gia đình đang đi dạo trong khu vườn xanh.' },
                    { en: 'This is a picture of a family seen from behind.', vi: 'Đây là bức ảnh về một gia đình nhìn từ phía sau.' },
                    { en: 'The picture captures a moment of parents strolling with their son.', vi: 'Bức ảnh ghi lại khoảnh khắc bố mẹ đi dạo cùng con trai.' }
                ],
                [
                    { en: 'I can see a man and a woman wearing summer clothes and hats.', vi: 'Tôi thấy một cặp đôi mặc đồ mùa hè và đội mũ.' },
                    { en: 'A small boy is walking right between them.', vi: 'Một bé trai nhỏ đang bước đi ngay giữa hai người.' },
                    { en: 'They are holding hands as they walk forward.', vi: 'Họ đang nắm tay nhau bước về phía trước.' }
                ],
                [
                    { en: 'In the center of the picture, there is a narrow gravel path.', vi: 'Ở giữa bức ảnh có một lối đi trải sỏi nhỏ.' },
                    { en: 'On the left and right sides, tall green trees and neat hedges are lined up.', vi: 'Hai bên trái phải là hàng cây xanh cao và bụi cây được cắt tỉa gọn.' },
                    { en: 'In the background, I can see a large glass greenhouse with a dome.', vi: 'Ở hậu cảnh, tôi thấy một nhà kính lớn có mái vòm.' }
                ],
                [
                    { en: 'They might be enjoying a weekend family outing.', vi: 'Họ có thể đang tận hưởng buổi đi chơi cuối tuần cùng gia đình.' },
                    { en: 'The atmosphere seems very calm and peaceful.', vi: 'Bầu không khí có vẻ rất êm dịu và yên bình.' },
                    { en: 'Overall, it looks like a bright and pleasant afternoon.', vi: 'Nhìn chung, trông giống một buổi chiều sáng đẹp và dễ chịu.' }
                ]
            ],
            midSample: [
                { step: 1, label: 'B1', en: 'This picture shows a family from behind in a beautiful green garden.' },
                { step: 2, label: 'B2', en: 'A man and a woman wearing summer clothes and hats are walking with a small boy between them.' },
                { step: 3, label: 'B3', en: 'They are holding hands and walking along a small path. There are tall green trees and bushes on both sides, and in the background, I can see a big glass building.' },
                { step: 4, label: 'B4', en: 'It seems like a sunny, peaceful afternoon for a family walk.' }
            ],
            band100: 'This is a picture of a family from behind. A man, a woman, and a small boy are walking on a path. They are holding hands. There are many green trees on both sides. In the background, there is a big glass building.',
            band160Html: 'This image shows the <u><strong>rear view</strong></u> of a family <u><strong>taking a stroll</strong></u> along a gravel pathway in a lush garden. A couple, dressed in summer attire with hats, is holding hands with their young son who is walking between them. The path is <u><strong>flanked by neatly trimmed hedges</strong></u> and tall green trees. In the background, a <u><strong>prominent glass greenhouse</strong></u> with a dome structure stands at the end of the walkway. The bright daylight creates a pleasant and peaceful mood for a family outing.',
            band160Text: 'This image shows the rear view of a family taking a stroll along a gravel pathway in a lush garden. A couple, dressed in summer attire with hats, is holding hands with their young son who is walking between them. The path is flanked by neatly trimmed hedges and tall green trees. In the background, a prominent glass greenhouse with a dome structure stands at the end of the walkway. The bright daylight creates a pleasant and peaceful mood for a family outing.',
            vocab: [
                { en: 'Rear view', vi: 'Góc nhìn từ phía sau' },
                { en: 'Taking a stroll', vi: 'Đi dạo' },
                { en: 'Flanked by neatly trimmed hedges', vi: 'Được bao bọc/chạy dọc hai bên bởi những bụi cây được cắt tỉa gọn gàng.' },
                { en: 'Prominent glass greenhouse', vi: 'Nhà kính bằng thủy tinh nổi bật' }
            ]
        },
        {
            id: 6,
            label: 'TRANH 06',
            title: 'Tiệc nướng BBQ ngoài trời',
            img: 'media/part2/p2_pic_6.jpg',
            analysis: [
                'Tiệc nướng BBQ ngoài trời trong sân vườn (outdoor barbecue).',
                'Người đàn ông lớn tuổi râu xám, đeo tạp dề kẻ ca-rô xanh.',
                'Mỉm cười nướng thịt trên bếp đen; phía sau mọi người ngồi bàn dưới cây xanh.',
                'Không khí gia đình vui vẻ, thoải mái.'
            ],
            hints: [
                [
                    { en: 'The picture shows an outdoor barbecue party in a garden.', vi: 'Bức ảnh cho thấy một bữa tiệc nướng BBQ ngoài trời trong vườn.' },
                    { en: 'This is a picture of a family gathering outdoors.', vi: 'Đây là bức ảnh về buổi tụ họp gia đình ngoài trời.' },
                    { en: 'This picture seems to have been taken in a sunny backyard.', vi: 'Bức ảnh có vẻ được chụp tại sân sau nhà đầy nắng.' }
                ],
                [
                    { en: 'An elderly man with a grey beard is standing in the foreground.', vi: 'Một người đàn ông lớn tuổi râu xám đang đứng ở tiền cảnh.' },
                    { en: 'He is dressed in a blue checkered apron and smiling warmly.', vi: 'Ông ấy đeo tạp dề kẻ ca-rô xanh và mỉm cười ấm áp.' },
                    { en: 'I can see him holding tongs to flip meat on a black grill.', vi: 'Tôi thấy ông đang cầm kẹp lật thịt trên bếp nướng màu đen.' }
                ],
                [
                    { en: 'In the background, several people are sitting around a patio table.', vi: 'Ở hậu cảnh, vài người đang ngồi quanh bàn sân vườn.' },
                    { en: 'Behind the man, green trees and bushes surround the garden.', vi: 'Phía sau ông ấy, cây xanh và bụi cây bao quanh khu vườn.' },
                    { en: 'They appear to be chatting and enjoying drinks together.', vi: 'Họ dường như đang trò chuyện và thưởng thức đồ uống cùng nhau.' }
                ],
                [
                    { en: 'It seems like everyone is having a great time at the party.', vi: 'Có vẻ như mọi người đều đang rất vui tại bữa tiệc.' },
                    { en: 'The atmosphere seems friendly and relaxed.', vi: 'Bầu không khí có vẻ thân thiện và thoải mái.' },
                    { en: 'Overall, it looks like a warm weekend barbecue.', vi: 'Nhìn chung, trông giống một buổi tiệc nướng cuối tuần ấm cúng.' }
                ]
            ],
            midSample: [
                { step: 1, label: 'B1', en: 'This photo shows an outdoor barbecue party in a backyard.' },
                { step: 2, label: 'B2', en: 'In the foreground, an older man with a grey beard is wearing a blue checkered apron.' },
                { step: 3, label: 'B3', en: 'He is smiling and cooking meat on a black grill. In the background, a few people are sitting around a table and talking near some green trees.' },
                { step: 4, label: 'B4', en: 'From this picture, it looks like a warm, sunny day and everyone is enjoying the party.' }
            ],
            band100: 'This is a picture of an outdoor barbecue party. In the foreground, an old man with a grey beard is wearing a blue checkered apron. He is cooking meat on a black grill and smiling. In the background, there are some people sitting around a table in a garden with green trees. They look like they are having a good time.',
            band160Html: 'This image captures a lively outdoor family gathering centered around a barbecue. In the foreground, an elderly man with a neatly trimmed grey beard and wearing a <u><strong>checkered apron</strong></u> is happily <u><strong>tending to a black grill</strong></u>, using tongs to flip pieces of meat. He has a warm smile on his face, showing he enjoys the activity. <u><strong>In the blurred background</strong></u>, several family members are gathered around a patio table, chatting and enjoying drinks in a lush garden filled with green foliage. The bright daylight and natural setting create a <u><strong>convivial and cheerful atmosphere</strong></u>.',
            band160Text: 'This image captures a lively outdoor family gathering centered around a barbecue. In the foreground, an elderly man with a neatly trimmed grey beard and wearing a checkered apron is happily tending to a black grill, using tongs to flip pieces of meat. He has a warm smile on his face, showing he enjoys the activity. In the blurred background, several family members are gathered around a patio table, chatting and enjoying drinks in a lush garden filled with green foliage. The bright daylight and natural setting create a convivial and cheerful atmosphere.',
            vocab: [
                { en: 'Checkered apron', vi: 'Tạp dề họa tiết kẻ ca-rô' },
                { en: 'Tending to a black grill', vi: 'Đang chăm chút/nướng đồ trên vỉ nướng màu đen' },
                { en: 'In the blurred background', vi: 'Ở bối cảnh được làm mờ' },
                { en: 'Convivial and cheerful atmosphere', vi: 'Bầu không khí vui vẻ, thân mật và tràn ngập niềm vui.' }
            ]
        },
        {
            id: 7,
            label: 'TRANH 07',
            title: 'Ba thế hệ gia đình ôm nhau trên sofa',
            img: 'media/part2/p2_pic_7.jpg',
            analysis: [
                'Phòng khách ấm cúng, 3 người ngồi trên ghế sofa da màu nâu.',
                'Cô gái áo len cam, phụ nữ lớn tuổi và ông lão bên phải.',
                'Cô gái đang ôm mẹ/bà cười vui; sau sofa có cây cảnh trong nhà.',
                'Không khí gia đình hạnh phúc, gắn bó.'
            ],
            hints: [
                [
                    { en: 'The picture shows three people relaxing in a cozy living room.', vi: 'Bức ảnh cho thấy 3 người đang thư giãn trong phòng khách ấm cúng.' },
                    { en: 'This is a picture of a happy family moment indoors.', vi: 'Đây là bức ảnh về khoảnh khắc gia đình hạnh phúc trong nhà.' },
                    { en: 'The picture captures a moment of a daughter hugging her mother.', vi: 'Bức ảnh ghi lại khoảnh khắc con gái đang ôm mẹ.' }
                ],
                [
                    { en: 'A young woman dressed in an orange sweater is sitting on the left.', vi: 'Một cô gái trẻ mặc áo len cam đang ngồi bên trái.' },
                    { en: 'An elderly woman is laughing joyfully beside her.', vi: 'Một người phụ nữ lớn tuổi đang cười rạng rỡ bên cạnh cô ấy.' },
                    { en: 'An older man is sitting on the right side of the brown leather sofa.', vi: 'Một người đàn ông lớn tuổi ngồi bên phải ghế sofa da nâu.' }
                ],
                [
                    { en: 'In the center of the picture, the young woman is embracing her mother warmly.', vi: 'Ở giữa bức ảnh, cô gái trẻ đang ôm mẹ đầy tình cảm.' },
                    { en: 'Behind the sofa, I can see indoor green plants.', vi: 'Phía sau ghế sofa, tôi thấy cây xanh trang trí trong nhà.' },
                    { en: 'They appear to be very close and happy together.', vi: 'Họ dường như rất thân thiết và hạnh phúc bên nhau.' }
                ],
                [
                    { en: 'They might be parents and their adult daughter visiting home.', vi: 'Họ có thể là bố mẹ và cô con gái lớn về thăm nhà.' },
                    { en: 'The atmosphere seems warm, loving, and joyful.', vi: 'Bầu không khí có vẻ ấm áp, yêu thương và tràn đầy niềm vui.' },
                    { en: 'Overall, it looks like a wonderful family gathering.', vi: 'Nhìn chung, trông như một buổi sum họp gia đình tuyệt vời.' }
                ]
            ],
            midSample: [
                { step: 1, label: 'B1', en: 'This picture seems to have been taken in a cozy living room.' },
                { step: 2, label: 'B2', en: 'Three people are sitting closely together on a brown leather sofa: a young woman and an older couple.' },
                { step: 3, label: 'B3', en: 'On the left, the young woman in an orange sweater is hugging the older woman warmly, and they are both laughing. Next to them, the older man is smiling brightly. Behind them, I can see some green plants.' },
                { step: 4, label: 'B4', en: 'Overall, they look like a very happy and loving family.' }
            ],
            band100: 'This is a picture of three people on a brown leather sofa. There is an old man, an old woman, and a young woman. The young woman in an orange sweater is hugging the older woman. The old man is sitting next to them and laughing. They all look very happy and close to each other.',
            band160Html: 'This picture portrays an <u><strong>intimate family moment</strong></u> indoors. Three individuals, likely a young woman and her elderly parents, are sitting close together on a brown leather couch. On the left, the young woman, dressed in a vibrant orange sweater, is <u><strong>affectionately embracing</strong></u> her mother, who is laughing joyfully with her eyes closed. To the right, the elderly father, wearing a <u><strong>sweater vest</strong></u>, looks on with a broad, loving smile while placing a hand gently on his wife. The background is a cozy, modern living room setup with indoor plants, emphasizing a sense of <u><strong>strong familial bonds</strong></u> and domestic happiness.',
            band160Text: 'This picture portrays an intimate family moment indoors. Three individuals, likely a young woman and her elderly parents, are sitting close together on a brown leather couch. On the left, the young woman, dressed in a vibrant orange sweater, is affectionately embracing her mother, who is laughing joyfully with her eyes closed. To the right, the elderly father, wearing a sweater vest, looks on with a broad, loving smile while placing a hand gently on his wife. The background is a cozy, modern living room setup with indoor plants, emphasizing a sense of strong familial bonds and domestic happiness.',
            vocab: [
                { en: 'Intimate family moment', vi: 'Khoảnh khắc gia đình thân mật, ấm áp' },
                { en: 'Affectionately embracing', vi: 'Ôm một cách đầy tình cảm/âu yếm' },
                { en: 'Sweater vest', vi: 'Áo len gile' },
                { en: 'Strong familial bonds', vi: 'Mối quan hệ gia đình gắn kết khăng khít' }
            ]
        },
        {
            id: 8,
            label: 'TRANH 08',
            title: 'Nhân viên tiệm bánh bưng khay bánh nóng',
            img: 'media/part2/p2_pic_8.jpg?v=20261229_hd',
            source: 'PrepEdu',
            analysis: [
                'Bên trong một tiệm bánh / bếp bánh (inside a bakery).',
                'Nữ thợ làm bánh áo trắng, tạp dề xám & khách nam áo xanh quay lưng.',
                'Đang mỉm cười bưng khay bánh mới nướng; sau có kệ bếp và lò vi sóng.',
                'Bánh vừa ra lò, cô ấy sắp phục vụ khách.'
            ],
            hints: [
                [
                    { en: 'The picture shows two people inside a modern bakery.', vi: 'Bức ảnh cho thấy hai người bên trong một tiệm bánh hiện đại.' },
                    { en: 'This is a picture of a baker carrying fresh bread.', vi: 'Đây là bức ảnh về một thợ làm bánh đang bưng bánh mới.' },
                    { en: 'This picture seems to have been taken behind a bakery counter.', vi: 'Bức ảnh có vẻ được chụp phía sau quầy tiệm bánh.' }
                ],
                [
                    { en: 'A young woman dressed in a white uniform and a grey apron is facing the camera.', vi: 'Một phụ nữ mặc đồng phục trắng và tạp dề xám đang hướng về phía máy ảnh.' },
                    { en: 'She is smiling and carrying a large metal tray of bagels.', vi: 'Cô ấy mỉm cười và bưng một khay kim loại lớn đựng bánh bagel.' },
                    { en: 'On the left, I can see a man in a light blue shirt standing with his back to us.', vi: 'Bên trái, tôi thấy một người đàn ông mặc áo xanh nhạt đứng quay lưng lại.' }
                ],
                [
                    { en: 'In the center of the picture, fresh bagels are lined up neatly on the tray.', vi: 'Ở giữa bức ảnh, những chiếc bánh bagel tươi xếp ngay ngắn trên khay.' },
                    { en: 'In the background, there are kitchen counters, shelves, and a microwave.', vi: 'Ở hậu cảnh có quầy bếp, kệ đồ và lò vi sóng.' },
                    { en: 'She appears to be bringing the bread out to serve the customer.', vi: 'Cô ấy dường như đang mang bánh ra phục vụ khách.' }
                ],
                [
                    { en: 'It seems like the bagels have just come out of the oven.', vi: 'Có vẻ những chiếc bánh vừa mới ra lò.' },
                    { en: 'The man might be waiting to buy some fresh bread.', vi: 'Người đàn ông có thể đang chờ mua bánh tươi.' },
                    { en: 'Overall, it looks like a clean and friendly bakery.', vi: 'Nhìn chung, đây trông là một tiệm bánh sạch sẽ và thân thiện.' }
                ]
            ],
            midSample: [
                { step: 1, label: 'B1', en: 'It looks like this is a picture taken inside a bakery.' },
                { step: 2, label: 'B2', en: 'In the center, a woman wearing a white shirt and a grey apron is smiling at the camera.' },
                { step: 3, label: 'B3', en: 'She is carrying a large tray of fresh bagels with both hands. On the left, a man in a light blue shirt is standing with his back to us. In the background, I can see kitchen counters and a microwave.' },
                { step: 4, label: 'B4', en: 'She is probably a baker bringing fresh bread out for the customers.' }
            ],
            sample: 'Well, there are two people inside a bakery in this photo. The woman who is facing us is probably a baker because she\'s wearing a white uniform and a black hat to cover her hair. And she\'s coming out of the kitchen carrying bread. It looks like she has just taken the hot donuts out of the oven, and she\'s carrying the tray to the counter. We can see the oven behind her. The bakery looks very modern. I\'d guess that the baker is going to put the bread on some kind of bread rack or a shelf to cool so that people can buy it. She\'s smiling at the customer. Next, she\'s probably going to help the man in the blue shirt, who\'s waiting in front of the counter. His back is to us. He\'s probably hoping to buy some of that delicious fresh bread.'
        },
        {
            id: 9,
            label: 'TRANH 09',
            title: 'Chàng trai chơi đàn violin trong công viên',
            img: 'media/part2/p2_pic_9.jpg?v=20261229_hd',
            source: 'PrepEdu',
            analysis: [
                'Ngoài trời trong một công viên thành phố (city park).',
                'Chàng trai trẻ mặc áo sáng màu đứng trước giá nhạc.',
                'Chơi đàn violin; sau có người đi bộ, người ngồi ghế đá, cây xanh & tòa nhà cao.',
                'Không khí công viên thư giãn, dễ chịu.'
            ],
            hints: [
                [
                    { en: 'The picture shows a street musician playing outdoors in a park.', vi: 'Bức ảnh cho thấy một nhạc công đường phố chơi đàn ngoài công viên.' },
                    { en: 'This is a picture of a young man playing the violin.', vi: 'Đây là bức ảnh về một chàng trai trẻ đang chơi đàn violin.' },
                    { en: 'This picture seems to have been taken in a sunny city park.', vi: 'Bức ảnh có vẻ được chụp tại một công viên thành phố đầy nắng.' }
                ],
                [
                    { en: 'I can see a young man wearing a light blue shirt standing in the foreground.', vi: 'Tôi thấy một chàng trai mặc áo xanh nhạt đứng ở tiền cảnh.' },
                    { en: 'He is holding a violin and looking carefully at the sheet music.', vi: 'Anh ấy cầm đàn violin và chăm chú nhìn vào bản nhạc.' },
                    { en: 'The most noticeable object next to him is a black music stand.', vi: 'Đồ vật nổi bật nhất bên cạnh anh là giá để nhạc màu đen.' }
                ],
                [
                    { en: 'Behind the musician, a woman is walking across the park.', vi: 'Phía sau nhạc công, một người phụ nữ đang đi ngang qua công viên.' },
                    { en: 'On the left side, people are sitting on benches and relaxing on the grass.', vi: 'Ở bên trái, mọi người đang ngồi ghế đá và thư giãn trên bãi cỏ.' },
                    { en: 'In the background, there are big green trees and tall city buildings.', vi: 'Ở hậu cảnh có những hàng cây lớn và tòa nhà cao tầng.' }
                ],
                [
                    { en: 'It seems like the people in the park are enjoying the music.', vi: 'Có vẻ mọi người trong công viên đang thưởng thức tiếng nhạc.' },
                    { en: 'The atmosphere seems peaceful and pleasant.', vi: 'Bầu không khí có vẻ yên bình và dễ chịu.' },
                    { en: 'Overall, it looks like a relaxing afternoon outdoors.', vi: 'Nhìn chung, trông giống một buổi chiều thư giãn ngoài trời.' }
                ]
            ],
            midSample: [
                { step: 1, label: 'B1', en: 'This picture shows an outdoor scene in a city park.' },
                { step: 2, label: 'B2', en: 'In the foreground, a young man wearing a light blue shirt is standing in front of a music stand.' },
                { step: 3, label: 'B3', en: 'He is playing the violin carefully. Behind him, a woman is walking past, and other people are sitting on the grass and benches under big trees. In the background, there are tall buildings.' },
                { step: 4, label: 'B4', en: 'Overall, it looks like a nice, relaxing afternoon in the park.' }
            ],
            sample: 'A young man is playing the violin while looking at the music stand in front of him. In the background, we can see a woman walking through the park. She could be a college student on her way to campus. On the left side of the picture is an older gentleman sitting on a park bench with his legs crossed. It looks to be a college park full of people on their way to class or simply enjoying the music.'
        },
        {
            id: 10,
            label: 'TRANH 10',
            title: 'Nhân viên pha chế tại quầy quán cà phê',
            img: 'media/part2/p2_pic_10.jpg?v=20261229_hd',
            source: 'PrepEdu',
            analysis: [
                'Góc nhìn từ trên xuống bên trong quán cà phê (coffee shop).',
                '2 nhân viên pha chế sau quầy & 2 khách đứng chờ đối diện.',
                'Máy pha cà phê lớn có nhiều tách trắng xếp phía trên, bên cạnh có cây xanh.',
                'Quán cà phê ấm cúng và đang khá đông khách.'
            ],
            hints: [
                [
                    { en: 'The picture shows the inside of a busy coffee shop from above.', vi: 'Bức ảnh cho thấy bên trong một quán cà phê đông khách nhìn từ trên xuống.' },
                    { en: 'This is a picture of baristas working at a counter.', vi: 'Đây là bức ảnh về nhân viên pha chế đang làm việc tại quầy.' },
                    { en: 'This picture seems to have been taken inside a cozy café.', vi: 'Bức ảnh có vẻ được chụp trong một quán cà phê ấm cúng.' }
                ],
                [
                    { en: 'There are two baristas standing behind the counter.', vi: 'Có hai nhân viên pha chế đang đứng sau quầy.' },
                    { en: 'One of the baristas is wearing a black cap, while the other is making a cup of coffee.', vi: 'Một người đội mũ đen, trong khi người kia đang pha cà phê.' },
                    { en: 'Across the counter, two customers are waiting for their order.', vi: 'Phía đối diện quầy, hai khách hàng đang chờ đồ uống.' }
                ],
                [
                    { en: 'In the center of the picture, there is a large espresso machine.', vi: 'Ở giữa bức ảnh có một máy pha cà phê espresso cỡ lớn.' },
                    { en: 'On top of the machine, several white coffee cups are lined up neatly.', vi: 'Trên nóc máy, nhiều tách cà phê trắng xếp ngay ngắn.' },
                    { en: 'Next to the counter, I can see small potted plants and shelves of coffee bags.', vi: 'Cạnh quầy, tôi thấy các chậu cây nhỏ và kệ đựng túi cà phê.' }
                ],
                [
                    { en: 'It seems like the staff are busy preparing fresh drinks.', vi: 'Có vẻ nhân viên đang bận rộn pha chế đồ uống tươi ngon.' },
                    { en: 'The café might be quite popular among local customers.', vi: 'Quán cà phê này có thể khá được yêu thích.' },
                    { en: 'Overall, it looks like a cozy and lively coffee shop.', vi: 'Nhìn chung, trông như một quán cà phê ấm cúng và sôi động.' }
                ]
            ],
            midSample: [
                { step: 1, label: 'B1', en: 'This photo seems to have been taken inside a busy coffee shop.' },
                { step: 2, label: 'B2', en: 'Behind the counter, there are two baristas working near a large coffee machine.' },
                { step: 3, label: 'B3', en: 'One barista wearing a black cap is standing across from two customers, and the other man is making a cup of coffee. There are many white cups on top of the machine and green plants around the counter.' },
                { step: 4, label: 'B4', en: 'It looks like a cozy café where people enjoy getting fresh coffee.' }
            ],
            sample: 'This is a picture taken in a coffee shop. The barista in the black cap looks to be taking the order of the young couple in the queue. Beside the barista is a man in a denim shirt preparing a cup of coffee. Above the large coffee machine are several differently-sized coffee cups as well as some glasses.'
        },
        {
            id: 11,
            label: 'TRANH 11',
            title: 'Nhóm bạn quây quần bên lửa trại',
            img: 'media/part2/p2_pic_11.jpg?v=20261229_hd',
            source: 'PrepEdu',
            analysis: [
                'Nhóm bạn đi cắm trại ngoài trời gần núi (camping trip).',
                'Khoảng 8 người mặc đồ thoải mái ngồi vòng tròn trên ghế gỗ.',
                'Đống lửa trại xếp đá ở giữa; phía sau là núi đá và ánh hoàng hôn.',
                'Không khí ấm áp, thân thiết, vui vẻ.'
            ],
            hints: [
                [
                    { en: 'The picture shows a group of friends camping outdoors.', vi: 'Bức ảnh cho thấy một nhóm bạn đang đi cắm trại ngoài trời.' },
                    { en: 'This is a picture of people sitting around a campfire.', vi: 'Đây là bức ảnh về mọi người ngồi quây quần quanh lửa trại.' },
                    { en: 'The picture captures a moment of friends relaxing near the mountains.', vi: 'Bức ảnh ghi lại khoảnh khắc bạn bè thư giãn gần núi.' }
                ],
                [
                    { en: 'There are several people dressed in casual jackets and caps.', vi: 'Có vài người mặc áo khoác thường ngày và đội mũ.' },
                    { en: 'They are sitting in a circle on wooden stools.', vi: 'Họ đang ngồi thành vòng tròn trên những chiếc ghế đẩu gỗ.' },
                    { en: 'I can see them holding drinks, smiling, and chatting happily.', vi: 'Tôi thấy họ cầm đồ uống, mỉm cười và trò chuyện vui vẻ.' }
                ],
                [
                    { en: 'In the center of the picture, a small campfire is surrounded by rocks.', vi: 'Ở giữa bức ảnh, một đống lửa trại nhỏ được xếp đá xung quanh.' },
                    { en: 'In the background, tall rocky mountains are visible under the sky.', vi: 'Ở hậu cảnh là dãy núi đá cao hiện lên dưới bầu trời.' },
                    { en: 'They appear to be listening to one friend telling a story.', vi: 'Họ dường như đang chăm chú nghe một người bạn kể chuyện.' }
                ],
                [
                    { en: 'They might be close friends on a weekend camping trip.', vi: 'Họ có thể là bạn thân trong chuyến cắm trại cuối tuần.' },
                    { en: 'The atmosphere seems warm, friendly, and relaxing.', vi: 'Bầu không khí có vẻ ấm áp, thân thiện và thư giãn.' },
                    { en: 'Overall, it looks like a fun outdoor evening.', vi: 'Nhìn chung, trông như một buổi tối ngoài trời rất vui.' }
                ]
            ],
            midSample: [
                { step: 1, label: 'B1', en: 'This picture shows a group of friends camping outdoors.' },
                { step: 2, label: 'B2', en: 'They are sitting in a circle on wooden stools around a campfire in the center.' },
                { step: 3, label: 'B3', en: 'Everyone is dressed in casual clothes, holding drinks, smiling, and talking to each other. In the background, I can see tall rocky mountains under a bright evening sky.' },
                { step: 4, label: 'B4', en: 'It seems like they are enjoying a fun and relaxing trip together.' }
            ],
            sample: 'A large group of friends sit around a campfire on a clear and sunny day. Over the mountains, we can see the sun setting in the background. There are two men sitting on wooden stools across from one another and facing the group. The man in the red, white, and blue cap seems to be telling a story as everyone is looking towards him with interest. It could be a group of friends who are enjoying a camping trip and sharing drinks with one another.'
        },
        {
            id: 12,
            label: 'TRANH 12',
            title: 'Các nhà sư trong ngôi chùa cổ',
            img: 'media/part2/p2_pic_12.jpg?v=20261229_hd',
            source: 'PrepEdu',
            analysis: [
                'Bên trong hành lang một ngôi chùa cổ (old temple hallway).',
                '3 nhà sư mặc áo cà sa màu cam.',
                '2 chú tiểu đi và đọc sách, 1 sư đứng gần cột; bên phải có hàng tượng Phật vàng.',
                'Không gian rất yên tĩnh và trang nghiêm.'
            ],
            hints: [
                [
                    { en: 'The picture shows the hallway of an ancient temple.', vi: 'Bức ảnh cho thấy hành lang của một ngôi chùa cổ.' },
                    { en: 'This is a picture of three monks inside a traditional temple.', vi: 'Đây là bức ảnh về ba nhà sư bên trong ngôi chùa truyền thống.' },
                    { en: 'This picture seems to have been taken at a religious site.', vi: 'Bức ảnh có vẻ được chụp tại một di tích tôn giáo.' }
                ],
                [
                    { en: 'I can see three monks dressed in bright orange robes.', vi: 'Tôi thấy ba nhà sư mặc áo cà sa màu cam nổi bật.' },
                    { en: 'Two young monks are walking slowly and reading books.', vi: 'Hai chú tiểu đang bước đi chậm rãi và đọc sách.' },
                    { en: 'Another monk on the left is standing by a pillar reading as well.', vi: 'Một nhà sư khác bên trái cũng đang đứng đọc sách cạnh cột.' }
                ],
                [
                    { en: 'On the right side of the picture, a long row of golden Buddha statues is lined up.', vi: 'Ở bên phải bức ảnh, một hàng dài tượng Phật vàng xếp thẳng hàng.' },
                    { en: 'On the left side, tall pillars cast shadows across the stone floor.', vi: 'Ở bên trái, các cột cao đổ bóng xuống nền đá.' },
                    { en: 'Everyone appears to be very calm and focused on reading.', vi: 'Mọi người dường như rất tĩnh tâm và tập trung đọc sách.' }
                ],
                [
                    { en: 'It seems like a quiet time inside the temple.', vi: 'Có vẻ đây là khoảng thời gian yên tĩnh trong chùa.' },
                    { en: 'The atmosphere seems very peaceful and respectful.', vi: 'Bầu không khí rất yên bình và trang nghiêm.' },
                    { en: 'Overall, it looks like a serene, historic place.', vi: 'Nhìn chung, đây trông là một nơi cổ kính và thanh tịnh.' }
                ]
            ],
            midSample: [
                { step: 1, label: 'B1', en: 'This picture seems to have been taken inside an old temple.' },
                { step: 2, label: 'B2', en: 'There are three monks wearing orange robes standing in the long hallway.' },
                { step: 3, label: 'B3', en: 'In the middle, two young monks are walking slowly while reading books. Behind them on the left, another monk is also reading near the pillars. On the right side, there is a long row of golden Buddha statues.' },
                { step: 4, label: 'B4', en: 'Overall, the temple looks very quiet, traditional, and peaceful.' }
            ],
            sample: 'This is a picture of an ancient temple filled with identical Buddhist statues. The statues are located along the wall and all are dressed in orange robes. One of the statues on the right-hand side is sitting on a gold base while the others are placed on brown or black bases. In the background, we can see an older monk facing the statues and reading from a book. The two younger monks are also reading from books, and appear to be leaving the temple as they are walking away from the statues.'
        },
        {
            id: 13,
            label: 'TRANH 13',
            title: 'Ba cô gái uống cà phê ngoài trời',
            img: 'media/part2/p2_pic_13.jpg?v=20261229_hd',
            source: 'PrepEdu',
            analysis: [
                '3 cô gái ngồi quanh bàn ngoài trời nhiều cây xanh.',
                'Đội khăn trùm đầu/hijab màu cam, nâu, hồng ngồi cạnh nhau.',
                'Trò chuyện, mỉm cười; trên bàn có ly cà phê, giỏ bánh, điện thoại.',
                'Buổi gặp gỡ bạn bè vui vẻ, thư thái.'
            ],
            hints: [
                [
                    { en: 'The picture shows three young women sitting at an outdoor table.', vi: 'Bức ảnh cho thấy ba cô gái trẻ đang ngồi bên bàn ngoài trời.' },
                    { en: 'This is a picture of friends having coffee outside.', vi: 'Đây là bức ảnh về nhóm bạn uống cà phê ngoài trời.' },
                    { en: 'The picture captures a moment of friends chatting among green trees.', vi: 'Bức ảnh ghi lại khoảnh khắc bạn bè trò chuyện giữa nhiều cây xanh.' }
                ],
                [
                    { en: 'I can see three women wearing colorful headscarves and casual clothes.', vi: 'Tôi thấy ba người phụ nữ đội khăn trùm đầu rực rỡ và mặc đồ thường ngày.' },
                    { en: 'One woman on the left is wearing glasses and holding a white cup.', vi: 'Một cô gái bên trái đeo kính và đang cầm chiếc cốc trắng.' },
                    { en: 'The woman in the middle is smiling while listening to her friends.', vi: 'Cô gái ở giữa đang mỉm cười khi lắng nghe bạn mình.' }
                ],
                [
                    { en: 'In the center of the table, there is a basket of snacks and cups of coffee.', vi: 'Ở giữa bàn có một giỏ bánh ăn nhẹ và vài ly cà phê.' },
                    { en: 'Next to the cups, a smartphone is placed on the round table.', vi: 'Cạnh mấy chiếc cốc là một chiếc điện thoại đặt trên bàn tròn.' },
                    { en: 'In the background, many tall green trees surround the seating area.', vi: 'Ở hậu cảnh, nhiều cây xanh cao bao quanh khu ngồi uống nước.' }
                ],
                [
                    { en: 'They might be close friends catching up on a free afternoon.', vi: 'Họ có thể là bạn thân gặp gỡ hàn huyên vào buổi chiều rảnh rỗi.' },
                    { en: 'The atmosphere seems friendly and relaxed.', vi: 'Bầu không khí có vẻ thân thiện và thư giãn.' },
                    { en: 'Overall, it looks like an enjoyable outdoor coffee break.', vi: 'Nhìn chung, trông như một buổi nghỉ cà phê ngoài trời đầy thú vị.' }
                ]
            ],
            midSample: [
                { step: 1, label: 'B1', en: 'This photo shows three young women sitting at an outdoor table.' },
                { step: 2, label: 'B2', en: 'They are wearing colorful headscarves and casual jackets while sitting together around a round table.' },
                { step: 3, label: 'B3', en: 'They are smiling, talking, and enjoying their drinks. On the table, there are cups of coffee, a basket of snacks, and a phone. In the background, I can see many tall green trees.' },
                { step: 4, label: 'B4', en: 'It looks like they are close friends having a relaxing afternoon outside.' }
            ],
            sample: 'In this picture, three girls are drinking coffee while sitting at a table outdoors. At the center of the table is a basket of pastries and nearby is an iPhone in a red case. The girl wearing glasses is dressed in an orange head scarf and a blue jacket and is holding a white cup of coffee. Behind her seems to be a small cabin or house surrounded by a lot of small trees.'
        },
        {
            id: 14,
            label: 'TRANH 14',
            title: 'Hai đồng nghiệp nghỉ giải lao tại phòng ăn văn phòng',
            img: 'media/part2/p2_pic_14.jpg?v=20261229_hd',
            source: 'PMP English',
            analysis: [
                'Hai đồng nghiệp nữ ngồi trong khu nghỉ giải lao / pha cà phê văn phòng (break area).',
                'Cô bên trái đeo kính, mặc áo len xám đọc báo; cô bên phải mặc cardigan xanh đậm mỉm cười.',
                'Giữa bàn gỗ có cốc cà phê, đĩa bánh, sổ tay; phía sau có 2 máy pha cà phê & lò vi sóng.',
                'Không khí giờ nghỉ thư giãn, thân thiện.'
            ],
            hints: [
                [
                    { en: 'The picture shows two women sitting in an office break area.', vi: 'Bức ảnh cho thấy hai người phụ nữ ngồi trong khu nghỉ văn phòng.' },
                    { en: 'This is a picture of two coworkers taking a coffee break.', vi: 'Đây là bức ảnh về hai đồng nghiệp đang nghỉ uống cà phê.' },
                    { en: 'This picture seems to have been taken in a cozy kitchen area.', vi: 'Bức ảnh có vẻ được chụp trong một khu bếp nhỏ ấm cúng.' }
                ],
                [
                    { en: 'I can see a woman wearing glasses and a grey sweater reading a newspaper.', vi: 'Tôi thấy một phụ nữ đeo kính, mặc áo len xám đang đọc báo.' },
                    { en: 'Next to her, another woman in a dark cardigan is smiling warmly.', vi: 'Bên cạnh cô ấy, một phụ nữ khác mặc áo khoác xanh đậm đang mỉm cười.' },
                    { en: 'One of the women is reading, while the other is holding a cup of coffee.', vi: 'Một người đang đọc báo, trong khi người kia đang cầm cốc cà phê.' }
                ],
                [
                    { en: 'In the center of the table, there are coffee mugs, a plate of pastries, and a notebook.', vi: 'Ở giữa bàn có cốc cà phê, đĩa bánh ngọt và một cuốn sổ tay.' },
                    { en: 'In the background, there are coffee machines, mugs on shelves, and a white microwave.', vi: 'Ở hậu cảnh có máy pha cà phê, cốc trên kệ và lò vi sóng màu trắng.' },
                    { en: 'They appear to be enjoying a quiet break together.', vi: 'Họ dường như đang tận hưởng giờ nghỉ yên tĩnh cùng nhau.' }
                ],
                [
                    { en: 'It seems like they are taking a short rest during the workday.', vi: 'Có vẻ như họ đang nghỉ ngơi một lát trong ngày làm việc.' },
                    { en: 'The atmosphere seems calm, cozy, and friendly.', vi: 'Bầu không khí có vẻ êm dịu, ấm cúng và thân thiện.' },
                    { en: 'Overall, it looks like a pleasant break time at the office.', vi: 'Nhìn chung, trông như một giờ nghỉ dễ chịu tại văn phòng.' }
                ]
            ]
        },
        {
            id: 15,
            label: 'TRANH 15',
            title: 'Người đi xe đạp và đi bộ ven sông cạnh tàu điện',
            img: 'media/part2/p2_pic_15.jpg?v=20261229_hd',
            source: 'PMP English',
            analysis: [
                'Con đường ven sông ngoài trời tại một thành phố châu Âu.',
                'Người đàn ông đi xe đạp phía trước; bên phải có người đi bộ và tàu điện.',
                'Bên trái là mặt sông và lan can; phía xa có lâu đài cổ và hàng cây xanh.',
                'Thời tiết mát mẻ, nhiều mây; nhịp sống bình yên.'
            ],
            hints: [
                [
                    { en: 'The picture shows a riverside walkway in a European city.', vi: 'Bức ảnh cho thấy lối đi ven sông tại một thành phố châu Âu.' },
                    { en: 'This is a picture of people commuting outdoors along a river.', vi: 'Đây là bức ảnh về mọi người đi lại ngoài trời dọc bờ sông.' },
                    { en: 'This picture seems to have been taken on a cloudy afternoon.', vi: 'Bức ảnh có vẻ được chụp vào một buổi chiều nhiều mây.' }
                ],
                [
                    { en: 'I can see a man wearing a dark jacket riding a bicycle toward the camera.', vi: 'Tôi thấy một người đàn ông mặc áo khoác tối màu đang đạp xe về phía trước.' },
                    { en: 'On the right side, a woman and a man are walking along the pavement.', vi: 'Ở bên phải, một phụ nữ và một người đàn ông đang đi bộ trên vỉa hè.' },
                    { en: 'There are several benches and a tram stopped beside the walkway.', vi: 'Có vài băng ghế dài và một đoàn tàu điện bên cạnh lối đi.' }
                ],
                [
                    { en: 'On the left side of the picture, a wide river runs beside the railing.', vi: 'Ở bên trái bức ảnh, một con sông rộng chảy dọc lan can.' },
                    { en: 'In the background, an old castle sits on a hill surrounded by green trees.', vi: 'Ở hậu cảnh, một lâu đài cổ nằm trên đồi được cây xanh bao quanh.' },
                    { en: 'They appear to be enjoying their walk or commuting calmly.', vi: 'Họ dường như đang thong thả đi dạo hoặc di chuyển.' }
                ],
                [
                    { en: 'It seems like a popular place for walking and cycling.', vi: 'Có vẻ đây là nơi được ưa chuộng để đi bộ và đạp xe.' },
                    { en: 'The atmosphere seems cool, calm, and scenic.', vi: 'Bầu không khí có vẻ mát mẻ, yên bình và có cảnh đẹp.' },
                    { en: 'Overall, it looks like a typical peaceful day in the city.', vi: 'Nhìn chung, trông như một ngày yên bình thường thấy trong thành phố.' }
                ]
            ]
        },
        {
            id: 16,
            label: 'TRANH 16',
            title: 'Nhân viên thuyết trình biểu đồ trong phòng họp kính',
            img: 'media/part2/p2_pic_16.jpg?v=20261229_hd',
            source: 'PMP English',
            analysis: [
                'Buổi họp / thuyết trình trong phòng họp hiện đại có vách kính.',
                'Nữ nhân viên áo sơ mi xanh đứng chỉ biểu đồ trên màn hình; nam đồng nghiệp ngồi bên phải.',
                'Trên bàn có laptop, tài liệu, cốc nước; phía sau có tủ hồ sơ và cây xanh.',
                'Không khí làm việc chuyên nghiệp, tập trung.'
            ],
            hints: [
                [
                    { en: 'The picture shows a presentation inside a bright meeting room.', vi: 'Bức ảnh cho thấy một buổi thuyết trình trong phòng họp sáng sủa.' },
                    { en: 'This is a picture of two coworkers discussing a chart.', vi: 'Đây là bức ảnh về hai đồng nghiệp đang thảo luận về biểu đồ.' },
                    { en: 'This picture seems to have been taken in a modern office.', vi: 'Bức ảnh có vẻ được chụp tại một văn phòng hiện đại.' }
                ],
                [
                    { en: 'A young woman dressed in a blue shirt is standing on the left.', vi: 'Một phụ nữ trẻ mặc áo sơ mi xanh đang đứng ở bên trái.' },
                    { en: 'She is pointing at a colorful bar chart on the wall screen.', vi: 'Cô ấy đang chỉ vào biểu đồ cột đầy màu sắc trên màn hình treo tường.' },
                    { en: 'On the right, a man in a grey shirt is sitting at the table with a laptop.', vi: 'Bên phải, một người đàn ông mặc áo xám đang ngồi bên bàn với laptop.' }
                ],
                [
                    { en: 'In the center of the picture, there are folders, mugs, and notebooks on the desk.', vi: 'Ở giữa bức ảnh có bìa hồ sơ, cốc nước và sổ tay trên bàn.' },
                    { en: 'In the background, I can see large glass windows with blinds and a file shelf.', vi: 'Ở hậu cảnh, tôi thấy cửa kính lớn có rèm và kệ hồ sơ.' },
                    { en: 'They appear to be reviewing business performance together.', vi: 'Họ dường như đang cùng nhau xem xét kết quả công việc.' }
                ],
                [
                    { en: 'They might be colleagues working on a quarterly report.', vi: 'Họ có thể là đồng nghiệp đang làm báo cáo quý.' },
                    { en: 'The atmosphere seems professional and focused.', vi: 'Bầu không khí có vẻ chuyên nghiệp và tập trung.' },
                    { en: 'Overall, it looks like a productive office meeting.', vi: 'Nhìn chung, trông như một buổi họp văn phòng hiệu quả.' }
                ]
            ]
        },
        {
            id: 17,
            label: 'TRANH 17',
            title: 'Nữ du khách xem bản đồ ven sông gần cầu và tòa nhà cao tầng',
            img: 'media/part2/p2_pic_17.jpg?v=20261229_hd',
            source: 'PMP English',
            analysis: [
                'Cảnh ngoài trời ven sông vào ngày nắng đẹp, nền là đường chân trời thành phố.',
                'Nữ du khách đeo kính mặc áo khoác be cầm bản đồ; nam đi xe đạp bên phải.',
                'Phía sau có mặt sông, cây cầu dây văng lớn và nhiều tòa nhà cao tầng.',
                'Không khí du lịch / dạo phố thoải mái, thời tiết đẹp.'
            ],
            hints: [
                [
                    { en: 'The picture shows a woman reading a map along a riverside path.', vi: 'Bức ảnh cho thấy một phụ nữ đang xem bản đồ dọc lối đi ven sông.' },
                    { en: 'This is a picture of a sunny day near a modern city river.', vi: 'Đây là bức ảnh về một ngày nắng đẹp bên dòng sông thành phố hiện đại.' },
                    { en: 'This picture seems to have been taken in a lively downtown area.', vi: 'Bức ảnh có vẻ được chụp tại khu trung tâm thành phố nhộn nhịp.' }
                ],
                [
                    { en: 'I can see a young woman wearing glasses and a beige jacket holding a large map.', vi: 'Tôi thấy một phụ nữ trẻ đeo kính, mặc áo khoác be đang cầm tấm bản đồ lớn.' },
                    { en: 'On the right side, a man with a backpack is riding a bicycle.', vi: 'Ở bên phải, một người đàn ông đeo ba lô đang đạp xe.' },
                    { en: 'One person is checking directions, while the other is cycling along the lane.', vi: 'Một người đang xem đường, trong khi người kia đạp xe dọc làn đường.' }
                ],
                [
                    { en: 'On the left side of the picture, a bridge stretches across the blue river.', vi: 'Ở bên trái bức ảnh, một cây cầu bắc ngang dòng sông xanh.' },
                    { en: 'In the background, tall skyscrapers rise clearly under a bright sky.', vi: 'Ở hậu cảnh, các tòa nhà chọc trời hiện rõ dưới bầu trời sáng.' },
                    { en: 'The woman appears to be looking for a tourist destination.', vi: 'Người phụ nữ dường như đang tìm một điểm tham quan du lịch.' }
                ],
                [
                    { en: 'She might be a tourist visiting this city for the first time.', vi: 'Cô ấy có thể là du khách lần đầu đến thăm thành phố này.' },
                    { en: 'The atmosphere seems sunny, fresh, and enjoyable.', vi: 'Bầu không khí có vẻ nắng đẹp, trong lành và dễ chịu.' },
                    { en: 'Overall, it looks like a great afternoon for exploring the city.', vi: 'Nhìn chung, trông giống một buổi chiều tuyệt vời để khám phá thành phố.' }
                ]
            ]
        },
        {
            id: 18,
            label: 'TRANH 18',
            title: 'Nữ nhân viên xem điện thoại ngoài khuôn viên văn phòng kính',
            img: 'media/part2/p2_pic_18.jpg?v=20261229_hd',
            source: 'PMP English',
            analysis: [
                'Khuôn viên ngoài trời của một tòa nhà văn phòng hiện đại.',
                'Nữ nhân viên mặc vest xanh đậm, đeo thẻ đứng phía trước xem điện thoại.',
                'Phía sau có cầu thang ngoài trời rộng với nhiều nhân viên đang đi lại & tòa nhà kính.',
                'Không khí nơi làm việc năng động, sáng sủa.'
            ],
            hints: [
                [
                    { en: 'The picture shows an outdoor courtyard of a modern office campus.', vi: 'Bức ảnh cho thấy sân ngoài trời của một khu văn phòng hiện đại.' },
                    { en: 'This is a picture of office workers walking outside glass buildings.', vi: 'Đây là bức ảnh về các nhân viên văn phòng đi lại ngoài tòa nhà kính.' },
                    { en: 'This picture seems to have been taken during a sunny workday.', vi: 'Bức ảnh có vẻ được chụp vào một ngày làm việc đầy nắng.' }
                ],
                [
                    { en: 'I can see a woman dressed in a navy blazer and black pants on the right.', vi: 'Tôi thấy một phụ nữ mặc áo vest xanh đậm và quần đen ở bên phải.' },
                    { en: 'She is wearing an ID badge and smiling while looking at her phone.', vi: 'Cô ấy đeo thẻ nhân viên và mỉm cười khi xem điện thoại.' },
                    { en: 'There are several people walking up and down a wide staircase behind her.', vi: 'Có nhiều người đang đi lên xuống cầu thang rộng phía sau cô ấy.' }
                ],
                [
                    { en: 'In the center of the picture, colleagues are walking outdoors between buildings.', vi: 'Ở giữa bức ảnh, các đồng nghiệp đang đi lại ngoài trời giữa các tòa nhà.' },
                    { en: 'In the background, tall glass walls and green plants surround the courtyard.', vi: 'Ở hậu cảnh, vách kính cao và cây xanh bao quanh khu sân.' },
                    { en: 'The woman appears to be checking a message or her schedule.', vi: 'Người phụ nữ dường như đang kiểm tra tin nhắn hoặc lịch trình.' }
                ],
                [
                    { en: 'It seems like lunchtime or the end of a meeting.', vi: 'Có vẻ như đây là giờ nghỉ trưa hoặc lúc vừa tan họp.' },
                    { en: 'The atmosphere seems busy, bright, and energetic.', vi: 'Bầu không khí có vẻ nhộn nhịp, sáng sủa và tràn đầy năng lượng.' },
                    { en: 'Overall, it looks like a modern and welcoming workplace.', vi: 'Nhìn chung, đây trông là một nơi làm việc hiện đại và thân thiện.' }
                ]
            ]
        },
        {
            id: 19,
            label: 'TRANH 19',
            title: 'Diễn giả thuyết trình trong hội thảo có khán giả chụp ảnh slide',
            img: 'media/part2/p2_pic_19.jpg?v=20261229_hd',
            source: 'PMP English',
            analysis: [
                'Phòng hội thảo / đào tạo doanh nghiệp sáng sủa, có cửa kính lớn bên trái.',
                'Diễn giả nam mặc vest xanh đứng trước màn chiếu; nhiều khán giả ngồi nghe.',
                'Hai người ngồi giữa giơ điện thoại chụp ảnh slide; trên bàn có sổ tay và chai nước.',
                'Không khí buổi đào tạo sôi nổi, thu hút.'
            ],
            hints: [
                [
                    { en: 'The picture shows a business seminar inside a spacious training room.', vi: 'Bức ảnh cho thấy một buổi hội thảo doanh nghiệp trong phòng đào tạo rộng.' },
                    { en: 'This is a picture of a speaker presenting to a large audience.', vi: 'Đây là bức ảnh về một diễn giả đang thuyết trình trước đông người nghe.' },
                    { en: 'This picture seems to have been taken at a corporate workshop.', vi: 'Bức ảnh có vẻ được chụp tại một buổi tập huấn công ty.' }
                ],
                [
                    { en: 'A man dressed in a dark blue suit is standing in front of a projection screen.', vi: 'Một người đàn ông mặc vest xanh đậm đang đứng trước màn chiếu.' },
                    { en: 'There are several rows of attendees seated at long wooden tables.', vi: 'Có nhiều hàng người tham dự ngồi quanh các bàn gỗ dài.' },
                    { en: 'Two people in the middle are holding up their phones to take photos of the slides.', vi: 'Hai người ngồi giữa đang giơ điện thoại chụp lại slide trình chiếu.' }
                ],
                [
                    { en: 'In the center of the picture, notebooks, laptops, and water bottles are placed on the desks.', vi: 'Ở giữa bức ảnh có sổ tay, laptop và chai nước đặt trên bàn.' },
                    { en: 'On the left side, large glass windows let in natural daylight.', vi: 'Ở bên trái, cửa sổ kính lớn đón ánh sáng tự nhiên vào phòng.' },
                    { en: 'The audience appears to be very engaged in the presentation.', vi: 'Khán giả dường như rất chăm chú theo dõi bài thuyết trình.' }
                ],
                [
                    { en: 'They might be employees attending a training session.', vi: 'Họ có thể là nhân viên đang tham dự buổi đào tạo.' },
                    { en: 'The atmosphere seems attentive, lively, and informative.', vi: 'Bầu không khí có vẻ chăm chú, sôi nổi và giàu thông tin.' },
                    { en: 'Overall, it looks like a successful business workshop.', vi: 'Nhìn chung, trông như một buổi hội thảo thành công.' }
                ]
            ]
        },
        {
            id: 20,
            label: 'TRANH 20',
            title: 'Khách nữ chọn giày cao gót tại cửa hàng thời trang',
            img: 'media/part2/p2_pic_20.jpg',
            source: 'Sưu tầm',
            analysis: [
                'Trong một cửa hàng giày dép sáng sủa, hiện đại với kệ trưng bày màu trắng.',
                'Một cô gái trẻ tóc vàng uốn xoăn, mặc áo len cổ lọ sáng màu đang đứng xem giày.',
                'Tay cầm chiếc giày cao gót màu be, tay kia chạm vào chiếc giày đỏ trên kệ; xung quanh có nhiều giày nâu, bốt đen và túi xách.',
                'Cô ấy có vẻ đang so sánh hai mẫu giày để chọn mua.'
            ],
            hints: [
                [
                    { en: 'The picture shows a woman shopping in a bright shoe store.', vi: 'Bức ảnh cho thấy một người phụ nữ đang mua sắm trong cửa hàng giày sáng sủa.' },
                    { en: 'This is a picture of a customer browsing high-heeled shoes on display.', vi: 'Đây là bức ảnh về một khách hàng đang xem giày cao gót trưng bày.' },
                    { en: 'This picture seems to have been taken inside a modern fashion boutique.', vi: 'Bức ảnh có vẻ được chụp bên trong một cửa hàng thời trang hiện đại.' }
                ],
                [
                    { en: 'A young woman with wavy blonde hair is standing by the shelves.', vi: 'Một cô gái trẻ tóc vàng gợn sóng đang đứng cạnh kệ trưng bày.' },
                    { en: 'She is wearing a light sweater and holding a beige high heel.', vi: 'Cô ấy mặc áo len sáng màu và đang cầm một chiếc giày cao gót màu be.' },
                    { en: 'I can see her looking closely at the shoe in her hand.', vi: 'Tôi thấy cô ấy đang nhìn kỹ chiếc giày trên tay mình.' }
                ],
                [
                    { en: 'With her other hand, she is touching a red shoe on display.', vi: 'Tay kia của cô ấy đang chạm vào một chiếc giày màu đỏ trên kệ.' },
                    { en: 'On the white shelves, many shoes, boots, and bags are arranged neatly.', vi: 'Trên các kệ trắng, nhiều giày, bốt và túi xách được sắp xếp gọn gàng.' },
                    { en: 'On the right side, there is a pair of black ankle boots on the lower shelf.', vi: 'Ở bên phải, có một đôi bốt đen cổ thấp đặt trên kệ dưới.' }
                ],
                [
                    { en: 'It seems like she is comparing two pairs of shoes.', vi: 'Có vẻ như cô ấy đang so sánh hai đôi giày.' },
                    { en: 'The store looks very clean, bright, and well-organized.', vi: 'Cửa hàng trông rất sạch sẽ, sáng sủa và ngăn nắp.' },
                    { en: 'Overall, it looks like she is choosing shoes to buy.', vi: 'Nhìn chung, có vẻ cô ấy đang chọn giày để mua.' }
                ]
            ]
        }
    ];

    const Part2Manager = {
        activeMainTab: 'strategy',
        activeVocabId: 'people',
        activeVocabTopic: 'ALL',
        activePicId: 1,
        showPicHints: false,
        showPicAnswers: false,
        showVi: false,

        activeAudio: null,
        activeAudioBtn: null,
        activeAudioOrigHtml: '',

        playSampleAudio(url, fallbackText, btnEl) {
            if (btnEl && this.activeAudioBtn === btnEl && this.activeAudio && !this.activeAudio.paused) {
                this.stopAudio();
                return;
            }
            this.stopAudio();
            if (!url) {
                this.speak(fallbackText, btnEl);
                return;
            }
            const audio = new Audio(url);
            this.activeAudio = audio;
            if (btnEl) {
                this.activeAudioBtn = btnEl;
                this.activeAudioOrigHtml = btnEl.innerHTML;
                btnEl.innerHTML = '⏹ Dừng';
                btnEl.classList.add('playing');
            }
            const reset = () => {
                if (this.activeAudioBtn === btnEl && btnEl) {
                    btnEl.innerHTML = this.activeAudioOrigHtml || '🔊 Nghe mẫu';
                    btnEl.classList.remove('playing');
                }
                if (this.activeAudio === audio) {
                    this.activeAudio = null;
                    this.activeAudioBtn = null;
                }
            };
            audio.onended = reset;
            audio.onerror = () => {
                reset();
                this.speak(fallbackText, btnEl);
            };
            const p = audio.play();
            if (p && typeof p.catch === 'function') {
                p.catch(() => {
                    reset();
                    this.speak(fallbackText, btnEl);
                });
            }
        },

        speak(text, btnEl) {
            if (!text) return;
            // Reuse Gemini Studio TTS (natural human voice + WAV cache) with Neural browser fallback
            if (window.VstepSpeakingGrader && typeof window.VstepSpeakingGrader.speakEnglishText === 'function') {
                window.VstepSpeakingGrader.speakEnglishText(text, btnEl || null);
                return;
            }
            if (!window.speechSynthesis) return;
            try {
                window.speechSynthesis.cancel();
                const utter = new SpeechSynthesisUtterance(text);
                const voices = window.speechSynthesis.getVoices() || [];
                const pick = voices.find((v) => /Google US English|Samantha|Ava|Microsoft Aria/i.test(v.name || ''))
                    || voices.find((v) => /^en[-_]US/i.test(v.lang))
                    || voices.find((v) => /^en/i.test(v.lang));
                if (pick) utter.voice = pick;
                utter.lang = (pick && pick.lang) || 'en-US';
                utter.rate = 0.92;
                if (btnEl) {
                    btnEl.classList.add('playing');
                    utter.onend = () => btnEl.classList.remove('playing');
                    utter.onerror = () => btnEl.classList.remove('playing');
                }
                window.speechSynthesis.speak(utter);
            } catch (_) {}
        },

        stopAudio() {
            if (this.activeAudio) {
                try {
                    this.activeAudio.pause();
                    this.activeAudio.currentTime = 0;
                } catch (_) {}
                if (this.activeAudioBtn) {
                    this.activeAudioBtn.innerHTML = this.activeAudioOrigHtml || '🔊 Nghe mẫu';
                    this.activeAudioBtn.classList.remove('playing');
                }
                this.activeAudio = null;
                this.activeAudioBtn = null;
            }
            if (window.VstepSpeakingGrader && typeof window.VstepSpeakingGrader.stopActiveTts === 'function') {
                window.VstepSpeakingGrader.stopActiveTts();
            }
            try {
                if (window.speechSynthesis) window.speechSynthesis.cancel();
            } catch (_) {}
            document.querySelectorAll('.p2-speak-btn.playing, .btn-tone-audio.playing').forEach((b) => {
                b.classList.remove('playing');
            });
            if (window.SpeakingStudio) window.SpeakingStudio.stopAll();
        },

        selectPicture(picId) {
            this.stopAudio();
            this.activePicId = Number(picId) || 1;
            this.showPicHints = false;
            this.showPicAnswers = false;
            this.renderPracticeStage();
            document.querySelectorAll('.p2-pic-tab').forEach((btn) => {
                btn.classList.toggle('active', Number(btn.getAttribute('data-pic-id')) === this.activePicId);
            });
        },

        togglePicHints() {
            this.showPicHints = !this.showPicHints;
            const body = document.getElementById('p2PicHintsBody');
            const btn = document.getElementById('p2TogglePicHintsBtn');
            if (body) body.style.display = this.showPicHints ? 'block' : 'none';
            if (btn) btn.innerHTML = this.showPicHints ? '🙈 ẨN GỢI Ý TỪNG BƯỚC' : '💡 GỢI Ý TỪNG BƯỚC';
        },

        togglePicAnswers() {
            this.showPicAnswers = !this.showPicAnswers;
            const body = document.getElementById('p2PicAnswersBody');
            const btn = document.getElementById('p2TogglePicAnsBtn');
            if (body) body.style.display = this.showPicAnswers ? 'block' : 'none';
            if (btn) btn.innerHTML = this.showPicAnswers ? '🙈 ẨN BÀI MẪU THAM KHẢO' : '👁️ BÀI MẪU THAM KHẢO';
        },

        refreshPicSubmittedBadges() {
            if (!window.SpeakingStudio) return;
            const count = window.SpeakingStudio.getSubmittedCount(IIG_PICTURES.map((p) => 'part2_pic_' + p.id));
            const pill = document.getElementById('p2SubmittedProgressPill');
            if (pill) pill.innerHTML = `📤 Tiến độ nộp bài: <strong>${count}/${IIG_PICTURES.length} tranh</strong>`;
            document.querySelectorAll('.p2-pic-tab').forEach((btn) => {
                const pid = Number(btn.getAttribute('data-pic-id'));
                if (window.SpeakingStudio.isSubmitted('part2_pic_' + pid) && !btn.querySelector('.p1-nav-done-pill')) {
                    const span = document.createElement('span');
                    span.className = 'p1-nav-done-pill';
                    span.textContent = '✅';
                    btn.appendChild(span);
                }
            });
        },

        renderPracticeStage() {
            const stage = document.getElementById('p2PracticeStage');
            if (!stage) return;
            const pic = IIG_PICTURES.find((p) => p.id === this.activePicId) || IIG_PICTURES[0];
            const isIig = Boolean(pic.band100);
            const sourceName = pic.source || 'IIG Việt Nam';

            // Assemble BÀI MẪU THAM KHẢO directly from GỢI Ý TỪNG BƯỚC (B1 #1 + B2 #1–2 + B3 #1–2 + B4 #3)
            const builtMid = (Array.isArray(pic.hints) && pic.hints.length === 4) ? [
                { step: 1, label: 'B1', en: pic.hints[0][0].en },
                { step: 2, label: 'B2', en: `${pic.hints[1][0].en} ${pic.hints[1][1].en}` },
                { step: 3, label: 'B3', en: `${pic.hints[2][0].en} ${pic.hints[2][1].en}` },
                { step: 4, label: 'B4', en: pic.hints[3][2].en }
            ] : (Array.isArray(pic.midSample) ? pic.midSample : []);
            const midText = builtMid.map((s) => s.en).join(' ');
            const midHtml = midText ? `
                <div class="p2-ans-block bmid">
                    <div class="p2-ans-head">
                        <span>🎯 <strong>BÀI MẪU THAM KHẢO</strong> (Ghép trực tiếp từ <strong>Gợi ý từng bước</strong> • ~30s)</span>
                        <button type="button" class="p1-audio-btn p1-btn-normal p2-sample-play" onclick="Part2Manager.playSampleAudio('media/part2/audio/pic_${pic.id}_mid.mp3?v=20261229_v2', '${midText.replace(/'/g, "\\'")}', this)">🔊 Nghe mẫu</button>
                    </div>
                    <p class="p2-mid-body">
                        ${builtMid.map((seg) => `<span class="p2-seg s${seg.step}"><b>${seg.label}</b> ${seg.en}</span>`).join(' ')}
                    </p>
                </div>
            ` : '';

            const stepTitles = [
                'Bước 1: Bối cảnh chung',
                'Bước 2: Nhân vật / Vật thể chính',
                'Bước 3: Hoạt động & Bố cục xung quanh',
                'Bước 4: Cảm nhận / Phỏng đoán'
            ];
            const analysisHtml = Array.isArray(pic.analysis) ? `
                <div class="p2-hints-grid">
                    ${pic.analysis.map((line, i) => `
                        <div class="p2-hint-row">
                            <span class="p2-seg s${i + 1}"><b>B${i + 1}</b></span>
                            <div><strong class="p2-hint-title">${stepTitles[i] || `Bước ${i + 1}`}:</strong> ${line}</div>
                        </div>
                    `).join('')}
                </div>
            ` : '';
            const escHint = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
            const hintsHtml = Array.isArray(pic.hints) ? `
                <div class="p2-hints-2col">
                    ${pic.hints.map((h, i) => {
                        const list = Array.isArray(h) ? h : [h];
                        return `
                            <div class="p2-hint-card s${i + 1}">
                                <div class="p2-hint-card-head">
                                    <span class="p2-seg s${i + 1}"><b>B${i + 1}</b></span>
                                    <strong>${(stepTitles[i] || `Bước ${i + 1}`).toUpperCase()}</strong>
                                </div>
                                <ul class="p2-hint-bullets">
                                    ${list.map((it) => {
                                        const en = typeof it === 'string' ? it : it.en;
                                        const vi = typeof it === 'object' && it.vi ? it.vi : '';
                                        return `
                                            <li>
                                                <span class="p2-hint-en">${en}</span>
                                                <button type="button" class="p2-inline-spk" onclick="Part2Manager.speak('${escHint(en)}', this)" title="Nghe câu gợi ý">🔊</button>
                                                ${vi ? `<div class="p2-hint-vi">→ ${vi}</div>` : ''}
                                            </li>
                                        `;
                                    }).join('')}
                                </ul>
                            </div>
                        `;
                    }).join('')}
                </div>
            ` : '';

            const answersHtml = isIig
                ? `
                    ${midHtml}
                    <div class="p2-ans-block b100">
                        <div class="p2-ans-head">
                            <span>▶ Sample Answer | <strong>Band 100 – 120</strong></span>
                            <button type="button" class="p1-audio-btn p1-btn-slow p2-sample-play" onclick="Part2Manager.playSampleAudio('media/part2/audio/pic_${pic.id}_b100.mp3', '${pic.band100.replace(/'/g, "\\'")}', this)">🔊 Nghe mẫu</button>
                        </div>
                        <p>${pic.band100}</p>
                    </div>
                    <div class="p2-ans-block b160">
                        <div class="p2-ans-head">
                            <span>▶ Sample Answer | <strong>Band 160 – 200 (Nâng cao)</strong></span>
                            <button type="button" class="p1-audio-btn p1-btn-normal p2-sample-play" onclick="Part2Manager.playSampleAudio('media/part2/audio/pic_${pic.id}_b160.mp3', '${pic.band160Text.replace(/'/g, "\\'")}', this)">🔊 Nghe mẫu</button>
                        </div>
                        <p>${pic.band160Html}</p>
                        <ul class="p2-ans-vocab">
                            ${pic.vocab.map((v) => {
                                const spoken = v.en.replace(/\s*\([^)]*\)/g, '').replace(/\.\.\./g, '').replace(/'/g, "\\'");
                                return `<li><strong>${v.en}:</strong> ${v.vi} <button type="button" class="p2-inline-spk" onclick="Part2Manager.speak('${spoken}', this)" title="Nghe từ vựng">🔊</button></li>`;
                            }).join('')}
                        </ul>
                    </div>
                `
                : `
                    ${midHtml}
                    ${pic.sample ? `
                        <div class="p2-ans-block b160">
                            <div class="p2-ans-head">
                                <span>▶ Sample Answer (Tham khảo gốc)</span>
                                <button type="button" class="p1-audio-btn p1-btn-normal p2-sample-play" onclick="Part2Manager.playSampleAudio('media/part2/audio/pic_${pic.id}_orig.mp3', '${pic.sample.replace(/'/g, "\\'")}', this)">🔊 Nghe mẫu</button>
                            </div>
                            <p>${pic.sample}</p>
                        </div>
                    ` : ''}
                `;

            stage.innerHTML = `
                <div class="p2-stage-card">
                    <div class="p2-stage-head">
                        <span class="p1-hero-pill" style="margin:0;">🖼️ ${pic.label} • ${pic.title}</span>
                        <span class="time-pill time-prep">⏱ 45s Chuẩn bị • 🎙 30s Miêu tả</span>
                    </div>

                    <div class="p2-stage-img-wrap">
                        <img src="${pic.img}" alt="${pic.title}" class="p2-stage-img" loading="lazy">
                        ${analysisHtml ? `
                            <div class="p2-side-hints">
                                <div class="p2-side-hints-title">🧭 Phân tích nhanh 4 bước (45s chuẩn bị)</div>
                                ${analysisHtml}
                            </div>
                        ` : ''}
                    </div>

                    <!-- Phòng Ghi Âm & Nộp Bài Chấm Điểm Supabase (testId: 211..230) -->
                    <div id="p2SpeakingStudioMount"></div>

                    <!-- Nút ẩn/hiện GỢI Ý TỪNG BƯỚC & BÀI MẪU -->
                    <div class="p2-ans-toggle-bar">
                        <button type="button" id="p2TogglePicHintsBtn" class="p2-hint-toggle-btn" onclick="Part2Manager.togglePicHints()">
                            ${this.showPicHints ? '🙈 ẨN GỢI Ý TỪNG BƯỚC' : '💡 GỢI Ý TỪNG BƯỚC'}
                        </button>
                        <button type="button" id="p2TogglePicAnsBtn" class="btn-primary-cat" onclick="Part2Manager.togglePicAnswers()">
                            ${this.showPicAnswers ? '🙈 ẨN BÀI MẪU THAM KHẢO' : '👁️ BÀI MẪU THAM KHẢO'}
                        </button>
                    </div>

                    <div id="p2PicHintsBody" class="p2-pic-hints" style="display:${this.showPicHints ? 'block' : 'none'};">
                        <div class="p2-hints-heading">💡 GỢI Ý TỪNG BƯỚC (CHỌN CÂU MẪU KÈM NGHĨA)</div>
                        ${hintsHtml}
                    </div>

                    <div id="p2PicAnswersBody" class="p2-pic-answers" style="display:${this.showPicAnswers ? 'block' : 'none'};">
                        ${answersHtml}
                        <div class="p2-ans-source">Nguồn hình ảnh &amp; bài mẫu gốc: <strong>${sourceName}</strong></div>
                    </div>
                </div>
            `;

            const promptSample = isIig
                ? `Đáp án tham khảo Band 100–120:\n${pic.band100}\nĐáp án tham khảo Band 160–200:\n${pic.band160Text}`
                : `Bài mẫu tham khảo:\n${pic.sample || midText}`;

            if (window.SpeakingStudio) {
                window.SpeakingStudio.mount('p2SpeakingStudioMount', {
                    itemKey: 'part2_pic_' + pic.id,
                    testId: 210 + pic.id,
                    topicTitle: `TOEIC Speaking · Part 02 · ${pic.label}: ${pic.title}`,
                    audioLabel: `Part 02 · ${pic.label}`,
                    promptText: `[TOEIC SPEAKING PART 2 — DESCRIBE A PICTURE]\n${pic.label}: ${pic.title}\n${promptSample}\n\nTiêu chí chấm điểm ETS Part 2 (45s chuẩn bị, 30s trả lời): Phát âm, Ngữ điệu & Trọng âm, Ngữ pháp (ưu tiên Hiện tại tiếp diễn & There is/are), Từ vựng & Sự mạch lạc (Cohesion).`,
                    prepSeconds: 45,
                    speakSeconds: 30,
                    hideFreeRecord: true,
                    onSubmitted: () => this.refreshPicSubmittedBadges()
                });
            }
        },

        selectMainTab(tabId) {
            this.stopAudio();
            this.activeMainTab = tabId || 'strategy';
            document.querySelectorAll('.p2-main-tab').forEach((btn) => {
                btn.classList.toggle('active', btn.getAttribute('data-main-tab') === this.activeMainTab);
            });
            document.querySelectorAll('.p2-main-pane').forEach((pane) => {
                pane.classList.toggle('active', pane.getAttribute('data-main-pane') === this.activeMainTab);
            });
            const scrollArea = document.getElementById('main-scroll-area');
            if (scrollArea) scrollArea.scrollTop = 0;
        },

        selectVocab(id) {
            this.activeVocabId = id;
            this.activeVocabTopic = 'ALL';
            this.renderVocabPanel();
            document.querySelectorAll('.p2-vocab-tab').forEach((btn) => {
                btn.classList.toggle('active', btn.getAttribute('data-vocab-id') === id);
            });
        },

        selectVocabTopic(topic) {
            this.activeVocabTopic = topic || 'ALL';
            this.renderVocabPanel();
        },

        toggleVi() {
            this.showVi = !this.showVi;
            document.querySelectorAll('.p2-sample-vi-details').forEach((el) => {
                el.open = this.showVi;
            });
            const btn = document.getElementById('p2ToggleViBtn');
            if (btn) btn.innerHTML = this.showVi ? '🙈 Ẩn tất cả dịch' : '👁️ Hiện tất cả dịch';
        },

        renderVocabPanel() {
            const box = document.getElementById('p2VocabBody');
            if (!box) return;
            const cat = VOCAB_CATEGORIES.find((c) => c.id === this.activeVocabId) || VOCAB_CATEGORIES[0];
            const topics = Array.from(new Set(cat.items.map((it) => it.topic)));
            const activeTopic = topics.includes(this.activeVocabTopic) ? this.activeVocabTopic : 'ALL';
            const visibleGroups = (activeTopic === 'ALL' ? topics : [activeTopic]).map((t) => ({
                topic: t,
                items: cat.items.filter((it) => it.topic === t)
            }));

            const escAttr = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");

            box.innerHTML = `
                <div class="p2-topic-chips">
                    <button type="button" class="p2-topic-chip ${activeTopic === 'ALL' ? 'active' : ''}" onclick="Part2Manager.selectVocabTopic('ALL')">Tất cả (${cat.items.length})</button>
                    ${topics.map((t) => {
                        const cnt = cat.items.filter((it) => it.topic === t).length;
                        return `<button type="button" class="p2-topic-chip ${activeTopic === t ? 'active' : ''}" onclick="Part2Manager.selectVocabTopic('${escAttr(t)}')">${t} (${cnt})</button>`;
                    }).join('')}
                </div>
                <div class="p2-vocab-groups">
                    ${visibleGroups.map((g) => `
                        <div class="p2-vocab-group">
                            <div class="p2-vocab-group-title">${g.topic} <span>${g.items.length} mục</span></div>
                            <div class="score-table-wrap">
                                <table class="iig-format-table p2-vocab-table">
                                    <thead>
                                        <tr>
                                            <th style="width:20%;">Từ vựng / Cụm từ</th>
                                            <th style="width:22%;">Phiên âm (IPA)</th>
                                            <th style="width:20%;">Nghĩa tiếng Việt</th>
                                            <th style="width:30%;">Cụm nói mẫu (Part 2)</th>
                                            <th style="width:8%; text-align:center;">Nghe</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${g.items.map((it) => {
                                            const spoken = it.en;
                                            return `
                                                <tr>
                                                    <td class="p2-en-cell">${it.en}</td>
                                                    <td class="p1-vocab-ipa">${it.ipa || ''}</td>
                                                    <td>${it.vi}</td>
                                                    <td class="p2-ex-phrase">“${it.ex || it.en}”</td>
                                                    <td style="text-align:center;">
                                                        <button type="button" class="btn-tone-audio btn-vocab-sm" onclick="Part2Manager.speak('${escAttr(spoken)}', this)" title="Nghe phát âm ${escAttr(it.en)}">🔊</button>
                                                    </td>
                                                </tr>
                                            `;
                                        }).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        },

        renderExpr(en, vi, examples = []) {
            const escAttr = (s) => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
            const formattedEn = en.replace(/\[([^\]]+)\]/g, '<span class="p2-slot">[$1]</span>');
            const mainSpeak = examples.length ? examples[0] : en.replace(/\[|\]/g, '');
            const exHtml = examples.length ? `
                <div class="p2-expr-examples">
                    ${examples.map((ex, i) => `
                        <div class="p2-ex-line">
                            <span class="p2-ex-badge">VD ${i + 1}</span>
                            <span class="p2-ex-text">${ex}</span>
                            <button type="button" class="p2-inline-spk p2-ex-spk" onclick="Part2Manager.speak('${escAttr(ex)}', this)" title="Nghe ví dụ ${i + 1}">🔊</button>
                        </div>
                    `).join('')}
                </div>
            ` : '';
            return `
                <li>
                    <div class="p2-expr-row">
                        <div class="p2-expr-top">
                            <div>
                                <strong class="p2-expr-en">${formattedEn}</strong>
                                ${vi ? `<span class="p2-expr-vi">→ ${vi}</span>` : ''}
                            </div>
                            <button type="button" class="p2-speak-btn" onclick="Part2Manager.speak('${escAttr(mainSpeak)}', this)" title="Nghe ví dụ mẫu">🔊</button>
                        </div>
                        ${exHtml}
                    </div>
                </li>
            `;
        },

        render() {
            const root = document.getElementById('part2-root');
            if (!root) return;

            root.innerHTML = `
                <div class="p2-wrapper">

                    <!-- THANH TAB ĐIỀU HƯỚNG NHANH PART 02 (KHÔNG PHẢI CUỘN DÀI) -->
                    <div class="p2-main-tabs" role="tablist" aria-label="Điều hướng Part 02">
                        <button type="button" class="p2-main-tab ${this.activeMainTab === 'strategy' ? 'active' : ''}" data-main-tab="strategy" onclick="Part2Manager.selectMainTab('strategy')">🧭 Chiến thuật 4 bước</button>
                        <button type="button" class="p2-main-tab ${this.activeMainTab === 'vocab' ? 'active' : ''}" data-main-tab="vocab" onclick="Part2Manager.selectMainTab('vocab')">📚 Từ vựng (137)</button>
                        <button type="button" class="p2-main-tab ${this.activeMainTab === 'samples' ? 'active' : ''}" data-main-tab="samples" onclick="Part2Manager.selectMainTab('samples')">🎯 4 bài mẫu 30s</button>
                        <button type="button" class="p2-main-tab ${this.activeMainTab === 'practice' ? 'active' : ''}" data-main-tab="practice" onclick="Part2Manager.selectMainTab('practice')">🖼️ Thực hành 20 tranh</button>
                        <button type="button" class="p2-main-tab ${this.activeMainTab === 'rubric' ? 'active' : ''}" data-main-tab="rubric" onclick="Part2Manager.selectMainTab('rubric')">⚠️ Thang điểm &amp; Lỗi</button>
                    </div>

                    <div class="p2-main-pane ${this.activeMainTab === 'strategy' ? 'active' : ''}" data-main-pane="strategy">
                    <!-- HERO OVERVIEW -->
                    <div class="cat-frame-card p2-hero-card">
                        <span class="p1-hero-pill">🖼️ Questions 3–4 • Describe a Picture • Chuẩn Format Mới ETS / IIG</span>
                        <h2 class="p1-hero-heading">Chiến Thuật Miêu Tả Tranh 4 Bước Trong 30 Giây</h2>
                        <p class="p1-hero-sub">
                            Trong phần thi <strong>SPEAKING PART 02 (Q3–Q4)</strong>, bạn quan sát lần lượt <strong>2 bức ảnh</strong> đời thường hoặc công sở. Mỗi tranh có <strong>45 giây chuẩn bị</strong> và <strong>30 giây trả lời</strong> (thang điểm <strong>0 – 3</strong>/câu). Áp dụng công thức 4 bước từ <em>tổng quan → chi tiết → hoạt động → cảm nhận</em> giúp bạn nói trôi chảy, không lặp từ và không bị hụt giờ.
                        </p>

                        <!-- Phân bổ thời gian 30 giây nói + 45s chuẩn bị -->
                        <div class="p2-timeline-grid">
                            <div class="p2-time-box t-b1">
                                <span class="p2-time-tag">0 – 5 giây</span>
                                <strong>Bước 1: Bối cảnh chung</strong>
                                <span>1 câu mở đầu xác định nơi chụp / nội dung chính.</span>
                            </div>
                            <div class="p2-time-box t-b2">
                                <span class="p2-time-tag">5 – 13 giây</span>
                                <strong>Bước 2: Nhân vật / Vật chính</strong>
                                <span>1–2 câu tả chủ thể, trang phục, biểu cảm, vị trí.</span>
                            </div>
                            <div class="p2-time-box t-b3">
                                <span class="p2-time-tag">13 – 24 giây</span>
                                <strong>Bước 3: Hoạt động &amp; Xung quanh</strong>
                                <span>2–3 câu dùng <code>V-ing</code> &amp; giới từ vị trí.</span>
                            </div>
                            <div class="p2-time-box t-b4">
                                <span class="p2-time-tag">24 – 30 giây</span>
                                <strong>Bước 4: Cảm nhận / Phỏng đoán</strong>
                                <span>1 câu chốt không khí, thời tiết hoặc mối quan hệ.</span>
                            </div>
                        </div>

                        <div class="p2-prep-strip">
                            <strong>⏱️ Mẹo 45 giây chuẩn bị (Prep Time):</strong> Đừng cố viết nguyên câu dài! Hãy quét nhanh theo 4 điểm: <strong>(1)</strong> Trong nhà hay ngoài trời? → <strong>(2)</strong> Ai ở trung tâm? Mặc gì? → <strong>(3)</strong> Hành động <code>V-ing</code> gì? Đồ vật nào ở trái/phải/sau? → <strong>(4)</strong> Không khí ra sao?
                        </div>
                    </div>

                    <!-- 4 BƯỚC MIÊU TẢ TRANH CHI TIẾT -->
                    <div class="p2-steps-list">

                        <!-- BƯỚC 1 -->
                        <div class="skill-detail cat-frame-mini part-sky">
                            <div class="part-head-row">
                                <h4><span class="p2-step-badge s1">BƯỚC 1</span> Xác định bối cảnh chung của bức tranh</h4>
                                <span class="time-pill time-prep">0 – 5s • 1 câu mở đầu</span>
                            </div>
                            <p class="part-lead-text">
                                Trước hết, bạn nên giới thiệu khái quát về nơi chụp hoặc nội dung tổng thể của bức ảnh. Việc này giúp mở đầu bài nói một cách tự nhiên và giúp người nghe hình dung nhanh hơn. Khi quan sát, hãy chú ý:
                            </p>
                            <ul>
                                <li>Số lượng người, độ tuổi, giới tính, trang phục, hành động</li>
                                <li>Các đồ vật nổi bật, vị trí tương đối (trái, phải, trước, sau)</li>
                                <li>Môi trường xung quanh: là trong nhà hay ngoài trời? Buổi sáng hay buổi tối?</li>
                            </ul>
                            <p class="part-lead-text" style="margin-top:8px;">
                                Ghi nhớ chi tiết sẽ giúp bạn xây dựng bài nói có chiều sâu, không bị lặp từ hay dừng giữa chừng.
                            </p>
                            <div class="p2-sub-label">🗣️ Một số cách diễn đạt hữu ích:</div>
                            <ul class="p2-expr-list">
                                ${this.renderExpr('The picture shows [địa điểm / cảnh tượng / hoạt động].', 'Bức ảnh cho thấy...', [
                                    'The picture shows a family cooking together in the kitchen.',
                                    'The picture shows a busy city street during the daytime.'
                                ])}
                                ${this.renderExpr('This is a picture of [chủ thể / sự kiện / nơi chốn].', 'Đây là bức ảnh về...', [
                                    'This is a picture of an outdoor wedding on the beach.',
                                    'This is a picture of a group meeting in a modern office.'
                                ])}
                                ${this.renderExpr('The picture captures a moment of [khoảnh khắc / hoạt động V-ing].', 'Bức ảnh ghi lại khoảnh khắc...', [
                                    'The picture captures a moment of two women checking a map together.',
                                    'The picture captures a moment of friends enjoying a campfire trip.'
                                ])}
                                ${this.renderExpr('This picture seems to have been taken in [địa điểm].', 'Bức ảnh này có vẻ được chụp ở...', [
                                    'This picture seems to have been taken in a busy office.',
                                    'This picture seems to have been taken in a sunny public park.'
                                ])}
                                ${this.renderExpr('It looks like this is a picture of [sự kiện / nơi chốn / hoạt động].', 'Có vẻ như đây là bức ảnh về...', [
                                    'It looks like this is a picture of a team meeting.',
                                    'It looks like this is a picture of an outdoor wedding ceremony.'
                                ])}
                                ${this.renderExpr('This photo shows a scene in [địa điểm hoặc tình huống].', 'Bức ảnh mô tả một khung cảnh ở...', [
                                    'This photo shows a scene in a cozy café.',
                                    'This photo shows a scene in a crowded train station.'
                                ])}
                                ${this.renderExpr('This is an [indoor / outdoor: trong nhà / ngoài trời] picture taken during [thời điểm].', 'Đây là bức ảnh chụp trong nhà / ngoài trời vào...', [
                                    'This is an indoor picture taken during the daytime.',
                                    'This is an outdoor picture taken during a bright weekend afternoon.'
                                ])}
                            </ul>
                            <div class="p2-tip-box">
                                💡 <strong>Gợi ý:</strong> Bạn có thể đưa ra giả định về không gian (nhà hàng, công viên, văn phòng, cửa hàng...) hoặc thời điểm (ban ngày, buổi tối, cuối tuần...) để mở rộng ý.
                            </div>
                        </div>

                        <!-- BƯỚC 2 -->
                        <div class="skill-detail cat-frame-mini part-lavender">
                            <div class="part-head-row">
                                <h4><span class="p2-step-badge s2">BƯỚC 2</span> Nhận diện và mô tả nhân vật hoặc vật thể chính</h4>
                                <span class="time-pill time-prep">5 – 13s • 1–2 câu</span>
                            </div>
                            <p class="part-lead-text">
                                Sau phần mở đầu, hãy quan sát kỹ đối tượng trung tâm trong bức hình — đó có thể là con người, một nhóm người, hoặc một sự vật nổi bật.
                            </p>
                            <div class="p2-sub-label">🎯 1. Dẫn nhập đối tượng trung tâm (dùng chung):</div>
                            <ul class="p2-expr-list">
                                ${this.renderExpr('The first thing I notice is [nhân vật / vật thể chính + mô tả ngắn].', 'Điều đầu tiên tôi chú ý thấy là...', [
                                    'The first thing I notice is a young woman sitting at a desk.',
                                    'The first thing I notice is a large wooden table in the dining room.'
                                ])}
                                ${this.renderExpr('At the center of the picture, I can see [nhân vật / vật thể trung tâm].', 'Ở chính giữa bức tranh, tôi có thể thấy...', [
                                    'At the center of the picture, I can see two colleagues talking.',
                                    'At the center of the picture, I can see a family preparing a meal together.'
                                ])}
                                ${this.renderExpr('There is / There are [người hoặc vật + đặc điểm mô tả].', 'Có một / nhiều người hoặc vật...', [
                                    'There is a man in a dark suit standing near the door.',
                                    'There are several white chairs arranged on the sandy beach.'
                                ])}
                            </ul>
                            <div class="p2-sub-label">👤 2. Mô tả NGƯỜI (1 người → trang phục → nhiều người → so sánh):</div>
                            <ul class="p2-expr-list">
                                ${this.renderExpr('I can see a man / woman [hành động - V-ing].', 'Tôi có thể thấy một người đàn ông / phụ nữ đang...', [
                                    'I can see a man cooking meat on a grill.',
                                    'I can see a woman holding a paper map inside a car.'
                                ])}
                                ${this.renderExpr('A young woman / man is [hành động - V-ing].', 'Một cô gái / chàng trai trẻ đang...', [
                                    'A young woman is carrying a tray of fresh bread.',
                                    'A young man is playing the violin in the park.'
                                ])}
                                ${this.renderExpr('An elderly woman / man is [hành động - V-ing].', 'Một người phụ nữ / đàn ông lớn tuổi đang...', [
                                    'An elderly woman is laughing warmly with her daughter.',
                                    'An elderly man is smiling while grilling food outdoors.'
                                ])}
                                ${this.renderExpr('A [người] dressed in [trang phục] is [hành động V-ing].', 'Miêu tả nhanh trang phục: be wearing / be dressed in + trang phục.', [
                                    'A woman dressed in a casual yellow sweater is holding a bag.',
                                    'A man dressed in a white shirt and tie is pointing at the screen.'
                                ])}
                                ${this.renderExpr('There are several people [hành động - V-ing].', 'Có một vài người đang...', [
                                    'There are several people sitting around a table and chatting.',
                                    'There are several people walking along the city sidewalk.'
                                ])}
                                ${this.renderExpr('One of the women / men is [hành động - V-ing], while the other is [hành động - V-ing].', 'Một trong số họ đang..., trong khi người còn lại đang...', [
                                    'One of the women is sitting in the driver’s seat, while the other is pointing at the map.',
                                    'One of the men is typing on a laptop, while the other is taking notes.'
                                ])}
                            </ul>
                            <div class="p2-sub-label">📦 3. Mô tả VẬT (nổi bật → 1 vật → nhiều vật):</div>
                            <ul class="p2-expr-list">
                                ${this.renderExpr('The most noticeable object is [vật].', 'Đồ vật nổi bật nhất là...', [
                                    'The most noticeable object is a large glass greenhouse in the background.',
                                    'The most noticeable object is a wooden wedding arch draped with white cloth.'
                                ])}
                                ${this.renderExpr('I can see a/an [vật] [vị trí].', 'Tôi có thể thấy một đồ vật ở...', [
                                    'I can see a wooden table in the center of the room.',
                                    'I can see an orange car parked beside the women.'
                                ])}
                                ${this.renderExpr('There are several [vật] arranged [trạng thái].', 'Có một vài đồ vật được sắp xếp...', [
                                    'There are several white chairs arranged in rows on the sand.',
                                    'There are several coffee cups arranged neatly on top of the machine.'
                                ])}
                            </ul>
                            <div class="p2-tip-box">
                                💡 <strong>Mẹo:</strong> Hãy để ý đến các đặc điểm như <strong>giới tính, độ tuổi ước chừng, trang phục</strong> (vest, đồng phục, tạp dề, mũ bảo hộ...), <strong>biểu cảm khuôn mặt</strong> (mỉm cười, tập trung...), hoặc <strong>vị trí</strong> của nhân vật trong khung hình.
                            </div>
                        </div>

                        <!-- BƯỚC 3 -->
                        <div class="skill-detail cat-frame-mini part-mint">
                            <div class="part-head-row">
                                <h4><span class="p2-step-badge s3">BƯỚC 3</span> Mô tả chi tiết xung quanh, tương tác &amp; vị trí</h4>
                                <span class="time-pill time-speak">13 – 24s • TRỌNG TÂM</span>
                            </div>
                            <p class="part-lead-text">
                                Sau khi nêu chủ thể chính ở Bước 2, hãy mở rộng sang <strong>tương tác giữa các nhân vật</strong>, <strong>vị trí xung quanh</strong> (trái/phải/trước/sau) và <strong>trạng thái đồ vật</strong> — tránh lặp lại câu đơn <code>is/are + V-ing</code> đã nói.
                            </p>
                            <div class="p2-split-grid">
                                <div class="p2-mini-case">
                                    <strong>👥 Nếu tranh có người:</strong>
                                    <span>Nối thêm hành động song song, thái độ hoặc sự tương tác (nghe, chỉ tay, mỉm cười, trao đổi...).</span>
                                </div>
                                <div class="p2-mini-case">
                                    <strong>🏙️ Nếu tranh chỉ có cảnh vật:</strong>
                                    <span>Mô tả bố cục trái/phải/hậu cảnh và trạng thái vật thể (<code>parked</code>, <code>displayed</code>, <code>lined up</code>, <code>open</code>...).</span>
                                </div>
                            </div>
                            <div class="p2-sub-label">📍 1. Bố cục &amp; Vị trí xung quanh:</div>
                            <ul class="p2-expr-list">
                                ${this.renderExpr('In the [center / middle: trung tâm / chính giữa] of the picture, [người hoặc vật] [hành động / trạng thái].', 'Chỉ vị trí ở giữa khung hình', [
                                    'In the center of the picture, a family is cooking together in the kitchen.',
                                    'In the middle of the picture, there is a wooden wedding arch covered with white cloth.'
                                ])}
                                ${this.renderExpr('On the [left / right: bên trái / bên phải] side of the picture, [người hoặc vật] [hành động / trạng thái].', 'Chỉ vị trí ở hai bên khung hình', [
                                    'On the left side of the picture, a man is holding a laptop.',
                                    'On the right side of the picture, there are two potted plants by the wall.'
                                ])}
                                ${this.renderExpr('In the [background / foreground / corner: hậu cảnh / tiền cảnh / góc ảnh], I can see [người hoặc vật].', 'Mở rộng bối cảnh xa / gần / góc tranh', [
                                    'In the background, I can see several tall buildings and green trees.',
                                    'In the foreground, I can see a cup of coffee and an open notebook.'
                                ])}
                                ${this.renderExpr('[Next to / Behind / In front of: cạnh / sau / trước] [mốc chính], there is/are [vật / người].', 'Liên kết vị trí giữa các đối tượng', [
                                    'Behind the couple, other customers are sitting near the counter.',
                                    'In front of the wooden table, a shopping cart is partly filled with items.'
                                ])}
                            </ul>
                            <div class="p2-sub-label">🤝 2. Tương tác &amp; Hành động song song (tranh có người):</div>
                            <ul class="p2-expr-list">
                                ${this.renderExpr('They appear to be [hành động / tương tác V-ing] together.', 'Diễn tả sự kết nối, trao đổi giữa các nhân vật', [
                                    'They appear to be discussing directions on a paper map.',
                                    'They appear to be enjoying a meal and chatting warmly.'
                                ])}
                            </ul>
                            <div class="p2-sub-label">🏙️ 3. Trạng thái vật thể (tranh cảnh vật — bị động trạng thái):</div>
                            <ul class="p2-expr-list">
                                ${this.renderExpr('[vật số ít / số nhiều] is/are [trạng thái V3/ed hoặc tính từ] [vị trí].', 'VD: parked, placed, displayed, lined up, open, closed', [
                                    'Several cars are parked neatly along the side of the street.',
                                    'Rows of clothes are displayed cleanly on the wooden shelves.'
                                ])}
                            </ul>
                            <div class="p2-tip-box">
                                💡 <strong>Gợi ý:</strong> Nếu không biết tên chính xác một đồ vật (vd: <em>projector</em>), hãy diễn đạt đơn giản: <em>"a machine used for showing presentations"</em> thay vì im lặng!
                            </div>
                        </div>

                        <!-- BƯỚC 4 -->
                        <div class="skill-detail cat-frame-mini part-amber">
                            <div class="part-head-row">
                                <h4><span class="p2-step-badge s4">BƯỚC 4</span> Đưa ra cảm nhận cá nhân hoặc phỏng đoán</h4>
                                <span class="time-pill time-prep">24 – 30s • Câu kết tự nhiên</span>
                            </div>
                            <p class="part-lead-text">
                                Để bài nói trở nên tự nhiên và có tính cá nhân hơn, bạn nên đưa ra cảm xúc, đánh giá hoặc suy đoán nhẹ về tình huống trong tranh (đồng thời tránh bị khoảng lặng trước khi hết 30 giây!).
                            </p>
                            <div class="p2-sub-label">🔮 1. Phỏng đoán tình huống &amp; mối quan hệ:</div>
                            <ul class="p2-expr-list">
                                ${this.renderExpr('It seems like [mệnh đề].', 'Có vẻ như...', [
                                    'It seems like everyone is enjoying the event.',
                                    'It seems like the people are having a meeting.',
                                    'It seems like they are working together on a project.'
                                ])}
                                ${this.renderExpr('They might be [danh từ / V-ing].', 'Có thể họ là... / Có thể họ đang...', [
                                    'They might be co-workers.',
                                    'They might be discussing an important issue.',
                                    'They might be tourists visiting the city.'
                                ])}
                                ${this.renderExpr('Everyone seems to be [V-ing / tính từ].', 'Mọi người dường như đang...', [
                                    'Everyone seems to be having a good time.',
                                    'Everyone seems to be focused on their work.',
                                    'Everyone seems to be enjoying the outdoor activity.'
                                ])}
                            </ul>
                            <div class="p2-sub-label">💭 2. Cảm nhận cá nhân &amp; bầu không khí:</div>
                            <ul class="p2-expr-list">
                                ${this.renderExpr('From this picture, I get the feeling that [mệnh đề cảm nhận].', 'Từ bức tranh này, tôi có cảm giác rằng...', [
                                    'From this picture, I get the feeling that everyone is focused.',
                                    'From this picture, I get the feeling that they are having a great time.'
                                ])}
                                ${this.renderExpr('The atmosphere seems [tính từ].', 'Bầu không khí có vẻ...', [
                                    'The atmosphere seems very relaxed.',
                                    'The atmosphere seems lively and enjoyable.',
                                    'The atmosphere seems quite peaceful.'
                                ])}
                            </ul>
                            <div class="p2-sub-label">🎬 3. Câu chốt tổng quan:</div>
                            <ul class="p2-expr-list">
                                ${this.renderExpr('Overall, it looks like [danh từ / mệnh đề].', 'Nhìn chung, có vẻ đây là...', [
                                    'Overall, it looks like a busy day at the office.',
                                    'Overall, it looks like a relaxing outdoor activity.',
                                    'Overall, it looks like a pleasant gathering.'
                                ])}
                            </ul>
                            <div class="p2-tip-box">
                                💡 <strong>Quy tắc vàng:</strong> Không dừng nói quá sớm! Nếu miêu tả xong ý chính mà còn 5 giây, hãy thêm 1 câu về <em>ánh sáng (bright/cozy), thời tiết (sunny/cloudy), hoặc không khí (lively/peaceful)</em>.
                            </div>
                        </div>
                    </div>
                    </div>

                    <!-- NGÂN HÀNG TỪ VỰNG THEO CHỦ ĐỀ -->
                    <div class="p2-main-pane ${this.activeMainTab === 'vocab' ? 'active' : ''}" data-main-pane="vocab">
                    <div class="cat-frame-card">
                        <h3 class="instructions-heading">📚 Ngân Hàng Từ Vựng TOEIC Speaking Part 02 (5 Nhóm Chủ Đề)</h3>
                        <p class="instructions-intro">Chọn từng tab bên dưới để ôn trọn bộ từ vựng miêu tả người, sự vật, địa điểm làm việc, giải trí và du lịch — bấm 🔊 để nghe phát âm tiếng Anh.</p>
                        <div class="p2-vocab-tabs" role="tablist">
                            ${VOCAB_CATEGORIES.map((c) => `
                                <button type="button" class="p2-vocab-tab ${c.id === this.activeVocabId ? 'active' : ''}" data-vocab-id="${c.id}" onclick="Part2Manager.selectVocab('${c.id}')">${c.label}</button>
                            `).join('')}
                        </div>
                        <div id="p2VocabBody"></div>
                    </div>
                    </div>

                    <!-- 7 TRANH THỰC HÀNH IIG VIỆT NAM (CÓ GHI ÂM & BÀI MẪU BAND 100–120 / 160–200) -->
                    <div class="p2-main-pane ${this.activeMainTab === 'practice' ? 'active' : ''}" data-main-pane="practice">
                    <div class="cat-frame-card">
                        <div class="p1-selector-row">
                            <h3 class="instructions-heading" style="margin:0;border:none;padding:0;">🖼️ Thực Hành 20 Tranh Miêu Tả Chuẩn IIG, PrepEdu, PMP &amp; Sưu Tầm (Q3–Q4)</h3>
                            <span class="p1-submit-progress-pill" id="p2SubmittedProgressPill">
                                📤 Tiến độ nộp bài: <strong>${window.SpeakingStudio ? window.SpeakingStudio.getSubmittedCount(IIG_PICTURES.map((p) => 'part2_pic_' + p.id)) : 0}/${IIG_PICTURES.length} tranh</strong>
                            </span>
                        </div>
                        <p class="instructions-intro" style="margin-top:8px;">
                            Chọn từng tranh, bấm ghi âm (<strong>45s chuẩn bị → 30s miêu tả</strong>) và nộp bài chấm điểm. Bài mẫu <strong>Band 100–120 &amp; Band 160–200</strong> được ẩn sẵn để bạn tự luyện phản xạ trước!
                        </p>
                        <div class="p2-pic-tabs" role="tablist">
                            ${IIG_PICTURES.map((p) => {
                                const done = window.SpeakingStudio && window.SpeakingStudio.isSubmitted('part2_pic_' + p.id);
                                return `<button type="button" class="p2-pic-tab ${p.id === this.activePicId ? 'active' : ''}" data-pic-id="${p.id}" onclick="Part2Manager.selectPicture(${p.id})"><span>${p.label}</span>${done ? '<span class="p1-nav-done-pill">✅</span>' : ''}</button>`;
                            }).join('')}
                        </div>
                        <div id="p2PracticeStage"></div>
                    </div>
                    </div>

                    <!-- 4 BÀI MẪU 30 GIÂY CHUẨN CẤU TRÚC 4 BƯỚC -->
                    <div class="p2-main-pane ${this.activeMainTab === 'samples' ? 'active' : ''}" data-main-pane="samples">
                    <div class="cat-frame-card">
                        <div class="p1-section-head">
                            <div>
                                <h3 class="p1-section-title">🎯 4 Bài Mẫu 30 Giây Chuẩn 4 Bước (Các Chủ Đề Phổ Biến Nhất)</h3>
                                <p class="p1-section-sub">Mỗi câu được gắn nhãn màu <strong>B1 → B2 → B3 → B4</strong> tương ứng 4 bước. Bấm 🔊 để nghe đọc mẫu toàn bài (~28 giây).</p>
                            </div>
                            <button type="button" id="p2ToggleViBtn" class="p1-trans-btn" onclick="Part2Manager.toggleVi()">
                                ${this.showVi ? '🙈 Ẩn tất cả dịch' : '👁️ Hiện tất cả dịch'}
                            </button>
                        </div>

                        <div class="p2-samples-grid">
                            ${SAMPLE_ANSWERS.map((s) => {
                                const fullText = s.segments.map((seg) => seg.en).join(' ');
                                const safeFull = fullText.replace(/'/g, "\\'");
                                return `
                                    <div class="p2-sample-card">
                                        <div class="p2-sample-head">
                                            <div>
                                                <div class="p2-sample-title">${s.icon} ${s.title}</div>
                                                <span class="p2-sample-meta">${s.timeEst}</span>
                                            </div>
                                            <button type="button" class="p1-audio-btn p1-btn-normal p2-sample-play" onclick="Part2Manager.playSampleAudio('media/part2/audio/sample_${s.id}.mp3', '${safeFull}', this)">
                                                🔊 Nghe mẫu
                                            </button>
                                        </div>
                                        <div class="p2-sample-layout">
                                            ${s.img ? `
                                                <figure class="p2-sample-media">
                                                    <img src="${s.img}" alt="${s.title}" loading="lazy">
                                                    <figcaption>Ảnh minh hoạ (Pexels)</figcaption>
                                                </figure>
                                            ` : ''}
                                            <div class="p2-sample-body">
                                                ${s.segments.map((seg) => `
                                                    <span class="p2-seg s${seg.step}"><b>${seg.label}</b> ${seg.en}</span>
                                                `).join(' ')}
                                            </div>
                                        </div>
                                        <details class="p2-sample-vi-details" ${this.showVi ? 'open' : ''}>
                                            <summary>🇻🇳 Xem dịch nghĩa</summary>
                                            <div class="p2-sample-vi">${s.vi}</div>
                                        </details>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                    </div>

                    <!-- THANG ĐIỂM 0-3 & 5 LỖI NGỮ PHÁP PHỔ BIẾN -->
                    <div class="p2-main-pane ${this.activeMainTab === 'rubric' ? 'active' : ''}" data-main-pane="rubric">
                    <div class="cat-frame-card">
                        <h3 class="instructions-heading">⚠️ Thang Điểm ETS (0 – 3) &amp; 5 Lỗi Ngữ Pháp Dễ Mất Điểm Nhất</h3>

                        <div class="p2-rubric-grid">
                            <div class="p2-rubric-card r3">
                                <span class="p2-rubric-score">3 điểm (Tối đa)</span>
                                <p>Miêu tả rõ nét đặc trưng chính của tranh; phát âm dễ nghe; ngữ pháp &amp; từ vựng phù hợp giúp ý tưởng mạch lạc, liền mạch suốt 30 giây.</p>
                            </div>
                            <div class="p2-rubric-card r2">
                                <span class="p2-rubric-score">2 điểm (Trung bình)</span>
                                <p>Đúng nội dung nhưng thông tin rời rạc, thiếu chi tiết chính, từ vựng lặp lại hoặc có lỗi ngữ pháp/ngập ngừng khiến người nghe đôi lúc phải đoán ý.</p>
                            </div>
                            <div class="p2-rubric-card r1">
                                <span class="p2-rubric-score">1 điểm (Yếu)</span>
                                <p>Chỉ nói được vài từ hoặc câu rời rạc, sai ngữ pháp nặng làm méo nghĩa hoặc phát âm rất khó hiểu. (<strong>0 điểm:</strong> bỏ trống / lạc đề hoàn toàn).</p>
                            </div>
                        </div>

                        <div class="score-table-wrap" style="margin-top:18px;">
                            <table class="iig-format-table">
                                <thead>
                                    <tr>
                                        <th style="width:24%;">Lỗi hay gặp</th>
                                        <th style="width:36%;">❌ Câu sai phổ biến</th>
                                        <th style="width:40%;">✅ Cách sửa đúng chuẩn ETS</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>1. Sai thì động từ</strong></td>
                                        <td>A man <em>read</em> a book. / Two women <em>talk</em>.</td>
                                        <td>A man <strong>is reading</strong> a book. / Two women <strong>are talking</strong>.</td>
                                    </tr>
                                    <tr>
                                        <td><strong>2. Nhầm <code>has</code> / chia <code>There is/are</code></strong></td>
                                        <td>In the park <em>has</em> many trees. / There <em>is</em> some chairs.</td>
                                        <td>In the park, <strong>there are</strong> many trees. / There <strong>are</strong> some chairs.</td>
                                    </tr>
                                    <tr>
                                        <td><strong>3. Quên mạo từ <code>a / an / the</code></strong></td>
                                        <td><em>Man</em> is walking on <em>street</em>.</td>
                                        <td><strong>A</strong> man is walking on <strong>the</strong> street.</td>
                                    </tr>
                                    <tr>
                                        <td><strong>4. Dùng sai giới từ vị trí</strong></td>
                                        <td><em>In</em> the left side... / <em>At</em> the background...</td>
                                        <td><strong>On</strong> the left side... / <strong>In</strong> the background... / <strong>In</strong> the middle...</td>
                                    </tr>
                                    <tr>
                                        <td><strong>5. Thừa <code>is</code> với động từ thường</strong></td>
                                        <td>A woman <em>is look</em> at the menu. / She <em>is looks</em>...</td>
                                        <td>A woman <strong>is looking</strong> at the menu.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div class="iig-source-cite">
                            <i class="fa-solid fa-bookmark"></i>
                            <span>
                                <strong>Nguồn tổng hợp &amp; tham khảo:</strong> Giáo trình Miss Nguyệt •
                                <a href="https://iigvietnam.com/" target="_blank" rel="noopener noreferrer">IIG Việt Nam</a> •
                                <a href="https://www.ets.org/toeic.html" target="_blank" rel="noopener noreferrer">ETS TOEIC Official</a> •
                                Các nguồn luyện thi TOEIC Speaking Part 2 chuẩn format mới (Q3–Q4: 45s chuẩn bị, 30s trả lời).
                            </span>
                        </div>
                    </div>
                    </div>

                </div>
            `;

            this.renderVocabPanel();
            this.renderPracticeStage();
        }
    };

    window.Part2Manager = Part2Manager;
})();
