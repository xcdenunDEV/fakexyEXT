/**
 * Fakexy Data Generator v2.1
 * Simplified data: firstName, lastName, fullName, address, city, state, zipCode
 * Multi-language country names support
 */

const FakexyGenerator = {
    // Country info dengan nama multi-bahasa
    countries: {
        ID: {
            code: 'ID',
            flag: '🇮🇩',
            name: {
                id: 'Indonesia',
                en: 'Indonesia',
                native: 'Indonesia'
            },
            phoneFormat: '08##-####-####',
            emailDomains: ['gmail.com', 'yahoo.co.id', 'hotmail.com']
        },
        US: {
            code: 'US',
            flag: '🇺🇸',
            name: {
                id: 'Amerika Serikat',
                en: 'United States',
                native: 'United States of America'
            },
            phoneFormat: '(###) ###-####',
            emailDomains: ['gmail.com', 'yahoo.com', 'outlook.com', 'icloud.com']
        },
        UK: {
            code: 'UK',
            flag: '🇬🇧',
            name: {
                id: 'Inggris',
                en: 'United Kingdom',
                native: 'United Kingdom'
            },
            phoneFormat: '+44 7### ######',
            emailDomains: ['gmail.com', 'yahoo.co.uk', 'hotmail.co.uk']
        },
        KR: {
            code: 'KR',
            flag: '🇰🇷',
            name: {
                id: 'Korea Selatan',
                en: 'South Korea',
                native: '대한민국'
            },
            phoneFormat: '010-####-####',
            emailDomains: ['gmail.com', 'naver.com', 'daum.net', 'kakao.com']
        },
        SG: {
            code: 'SG',
            flag: '🇸🇬',
            name: {
                id: 'Singapura',
                en: 'Singapore',
                native: 'Singapore'
            },
            phoneFormat: '+65 9###-####',
            emailDomains: ['gmail.com', 'yahoo.com.sg', 'hotmail.com']
        },
        AU: {
            code: 'AU',
            flag: '🇦🇺',
            name: {
                id: 'Australia',
                en: 'Australia',
                native: 'Australia'
            },
            phoneFormat: '+61 4## ### ###',
            emailDomains: ['gmail.com', 'yahoo.com.au', 'bigpond.com']
        },
        UA: {
            code: 'UA',
            flag: '🇺🇦',
            name: {
                id: 'Ukraina',
                en: 'Ukraine',
                native: 'Україна'
            },
            phoneFormat: '+380 ## ### ## ##',
            emailDomains: ['gmail.com', 'ukr.net', 'i.ua']
        },
        VN: {
            code: 'VN',
            flag: '🇻🇳',
            name: {
                id: 'Vietnam',
                en: 'Vietnam',
                native: 'Việt Nam'
            },
            phoneFormat: '+84 9## ### ###',
            emailDomains: ['gmail.com', 'yahoo.com.vn', 'fpt.vn']
        },
        MY: {
            code: 'MY',
            flag: '🇲🇾',
            name: {
                id: 'Malaysia',
                en: 'Malaysia',
                native: 'Malaysia'
            },
            phoneFormat: '+60 1#-### ####',
            emailDomains: ['gmail.com', 'yahoo.com.my', 'hotmail.com']
        }
    },

    // Names data
    names: {
        ID: {
            male: ['Andi', 'Budi', 'Cahyo', 'Dedi', 'Eko', 'Fajar', 'Gunawan', 'Hendra', 'Irfan', 'Joko', 'Kurniawan', 'Lukman', 'Made', 'Nanda', 'Oscar', 'Putra', 'Rizky', 'Surya', 'Teguh', 'Umar', 'Wahyu', 'Yoga', 'Zaki', 'Agus', 'Arif', 'Bayu', 'Dimas', 'Fandi', 'Galih', 'Hadi', 'Ivan', 'Kevin', 'Leo', 'Muhamad', 'Nur', 'Oki', 'Prasetyo', 'Rendi', 'Sandi', 'Taufik', 'Ujang', 'Vicky', 'Wawan', 'Yandi', 'Zainal', 'Ahmad', 'Bambang', 'Candra', 'Dwi', 'Fikri'],
            female: ['Ani', 'Bunga', 'Citra', 'Dewi', 'Eka', 'Fitri', 'Gita', 'Hana', 'Indah', 'Julia', 'Kartika', 'Lestari', 'Maya', 'Nur', 'Oktavia', 'Putri', 'Ratna', 'Sari', 'Tika', 'Umi', 'Vera', 'Wulan', 'Yanti', 'Zahra', 'Anisa', 'Bella', 'Dian', 'Erna', 'Fina', 'Gina', 'Hesti', 'Ira', 'Jihan', 'Kiki', 'Linda', 'Mega', 'Nina', 'Ochi', 'Pipit', 'Qori', 'Rina', 'Shinta', 'Tari', 'Ulfa', 'Vina', 'Winda', 'Yuli', 'Zara', 'Ayu', 'Cindy'],
            last: ['Wijaya', 'Susanto', 'Hidayat', 'Pratama', 'Santoso', 'Nugroho', 'Saputra', 'Kurniawan', 'Setiawan', 'Putra', 'Wibowo', 'Gunawan', 'Hartono', 'Suryadi', 'Cahyadi', 'Permana', 'Kusuma', 'Ramadhan', 'Firmansyah', 'Adriansyah', 'Subekti', 'Prasetya', 'Wahyudi', 'Sudirman', 'Hakim', 'Rahman', 'Syahputra', 'Utama', 'Perdana', 'Maulana']
        },
        US: {
            male: ['James', 'John', 'Robert', 'Michael', 'William', 'David', 'Richard', 'Joseph', 'Thomas', 'Christopher', 'Charles', 'Daniel', 'Matthew', 'Anthony', 'Mark', 'Donald', 'Steven', 'Andrew', 'Paul', 'Joshua', 'Kenneth', 'Kevin', 'Brian', 'George', 'Timothy', 'Ronald', 'Edward', 'Jason', 'Jeffrey', 'Ryan', 'Jacob', 'Gary', 'Nicholas', 'Eric', 'Jonathan', 'Stephen', 'Larry', 'Justin', 'Scott', 'Brandon', 'Benjamin', 'Samuel', 'Raymond', 'Gregory', 'Frank', 'Alexander', 'Patrick', 'Jack', 'Dennis', 'Jerry'],
            female: ['Mary', 'Patricia', 'Jennifer', 'Linda', 'Barbara', 'Elizabeth', 'Susan', 'Jessica', 'Sarah', 'Karen', 'Lisa', 'Nancy', 'Betty', 'Margaret', 'Sandra', 'Ashley', 'Kimberly', 'Emily', 'Donna', 'Michelle', 'Dorothy', 'Carol', 'Amanda', 'Melissa', 'Deborah', 'Stephanie', 'Rebecca', 'Sharon', 'Laura', 'Cynthia', 'Kathleen', 'Amy', 'Angela', 'Shirley', 'Anna', 'Brenda', 'Pamela', 'Emma', 'Nicole', 'Helen', 'Samantha', 'Katherine', 'Christine', 'Debra', 'Rachel', 'Carolyn', 'Janet', 'Catherine', 'Maria', 'Heather'],
            last: ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson']
        },
        UK: {
            male: ['Oliver', 'George', 'Harry', 'Noah', 'Jack', 'Leo', 'Arthur', 'Muhammad', 'Oscar', 'Henry', 'William', 'Alfie', 'Charlie', 'Archie', 'Theo', 'Thomas', 'James', 'Edward', 'Alexander', 'Frederick', 'Sebastian', 'Ethan', 'Jacob', 'Max', 'Daniel', 'Lucas', 'Adam', 'Benjamin', 'Isaac', 'Elijah', 'Joshua', 'Samuel', 'Harrison', 'Jude', 'Dylan', 'Finley', 'Liam', 'Mason', 'Logan', 'Ryan', 'Connor', 'Tyler', 'Jamie', 'Harvey', 'Louis', 'Nathan', 'Jake', 'Callum', 'Aaron', 'Luke'],
            female: ['Olivia', 'Amelia', 'Isla', 'Ava', 'Mia', 'Ivy', 'Lily', 'Isabella', 'Rosie', 'Sophia', 'Grace', 'Emily', 'Freya', 'Poppy', 'Florence', 'Charlotte', 'Evie', 'Willow', 'Ella', 'Scarlett', 'Daisy', 'Sienna', 'Sophie', 'Alice', 'Ruby', 'Millie', 'Chloe', 'Phoebe', 'Evelyn', 'Harper', 'Maisie', 'Jessica', 'Emma', 'Hannah', 'Eleanor', 'Abigail', 'Georgia', 'Lucy', 'Ellie', 'Maya', 'Harriet', 'Bella', 'Imogen', 'Layla', 'Zara', 'Holly', 'Molly', 'Victoria', 'Elizabeth', 'Rebecca'],
            last: ['Smith', 'Jones', 'Williams', 'Taylor', 'Brown', 'Davies', 'Evans', 'Wilson', 'Thomas', 'Roberts', 'Johnson', 'Lewis', 'Walker', 'Robinson', 'Wood', 'Thompson', 'White', 'Watson', 'Jackson', 'Wright', 'Green', 'Harris', 'Cooper', 'King', 'Lee', 'Martin', 'Clarke', 'James', 'Morgan', 'Hughes']
        },
        KR: {
            male: ['민준', '서준', '도윤', '예준', '시우', '주원', '하준', '지호', '지후', '준서', '준우', '현우', '도현', '지훈', '건우', '우진', '선우', '서진', '민재', '현준', '연우', '유준', '정우', '승현', '승우', '지원', '민성', '준혁', '은우', '지성', '민우', '윤우', '재민', '시현', '유찬', '정민', '태윤', '성민', '지안', '준호', '민규', '진우', '현성', '동현', '성준', '재원', '태민', '준영', '수호', '은찬'],
            female: ['서연', '서윤', '지우', '서현', '민서', '하윤', '하은', '지유', '윤서', '지민', '채원', '수아', '지아', '지윤', '다은', '은서', '예은', '수빈', '소율', '예린', '채은', '유진', '예서', '소윤', '민지', '아린', '수연', '시은', '지은', '채윤', '서아', '하린', '유나', '소은', '나은', '다인', '예원', '세은', '아영', '시아', '윤지', '예지', '은채', '서영', '지현', '서은', '유빈', '소희', '시연', '태희'],
            last: ['김', '이', '박', '최', '정', '강', '조', '윤', '장', '임', '한', '오', '서', '신', '권', '황', '안', '송', '류', '전', '홍', '고', '문', '양', '손', '배', '백', '허', '유', '남']
        },
        SG: {
            male: ['Wei Ming', 'Jun Wei', 'Jia Wei', 'Zhi Wei', 'Jun Jie', 'Wei Jie', 'Kai Ming', 'Zhi Hao', 'Wei Liang', 'Jun Hao', 'Muhammad', 'Ahmad', 'Mohammad', 'Abdul', 'Rizwan', 'Farhan', 'Imran', 'Arjun', 'Raj', 'Vikram', 'Sanjay', 'Ravi', 'Brandon', 'Ryan', 'Justin', 'Marcus', 'Ethan', 'Jayden', 'Daniel', 'Nicholas'],
            female: ['Xin Yi', 'Jia Ying', 'Hui Min', 'Jia Min', 'Yu Xuan', 'Xin Hui', 'Jia Hui', 'Hui Ying', 'Xin Ying', 'Jia Xuan', 'Nur', 'Aisyah', 'Nurul', 'Fatimah', 'Siti', 'Priya', 'Lakshmi', 'Divya', 'Anjali', 'Rachel', 'Michelle', 'Joanne', 'Amanda', 'Nicole', 'Cheryl', 'Samantha', 'Ashley', 'Emily', 'Sophia', 'Sarah'],
            last: ['Tan', 'Lim', 'Lee', 'Ng', 'Wong', 'Goh', 'Chua', 'Ong', 'Koh', 'Teo', 'Chan', 'Yeo', 'Ho', 'Sim', 'Tay', 'Abdullah', 'Rahman', 'Hassan', 'Ibrahim', 'Mohamed', 'Ahmad', 'Ali', 'Khan', 'Hussain', 'Malik', 'Raj', 'Kumar', 'Singh', 'Krishnan', 'Pillai']
        },
        AU: {
            male: ['Oliver', 'Noah', 'Jack', 'William', 'Leo', 'Lucas', 'Henry', 'Thomas', 'Charlie', 'Oscar', 'James', 'Liam', 'Alexander', 'Ethan', 'Mason', 'Sebastian', 'Archer', 'Hunter', 'Cooper', 'Elijah', 'Harrison', 'Samuel', 'Max', 'Benjamin', 'Ryan', 'Harry', 'Jackson', 'Lachlan', 'Riley', 'Jayden', 'Jake', 'Mitchell', 'Connor', 'Angus', 'Finn', 'Jordan', 'Kai', 'Isaac', 'Nicholas', 'Blake', 'Tyler', 'Dominic', 'Caleb', 'Hamish', 'Declan', 'Patrick', 'Xavier', 'Aiden', 'Harvey', 'Zac'],
            female: ['Charlotte', 'Olivia', 'Amelia', 'Mia', 'Isla', 'Ava', 'Grace', 'Willow', 'Harper', 'Chloe', 'Ella', 'Sophie', 'Emily', 'Lily', 'Zoe', 'Matilda', 'Ruby', 'Evie', 'Ivy', 'Sienna', 'Luna', 'Audrey', 'Georgia', 'Scarlett', 'Isabella', 'Sophia', 'Aria', 'Penelope', 'Violet', 'Hazel', 'Ellie', 'Abigail', 'Hannah', 'Maddison', 'Jessica', 'Lucy', 'Phoebe', 'Summer', 'Stella', 'Mackenzie', 'Zara', 'Jasmine', 'Holly', 'Indie', 'Alice', 'Millie', 'Poppy', 'Imogen', 'Evelyn', 'Billie'],
            last: ['Smith', 'Jones', 'Williams', 'Brown', 'Wilson', 'Taylor', 'Johnson', 'White', 'Martin', 'Anderson', 'Thompson', 'Nguyen', 'Thomas', 'Walker', 'Harris', 'Lee', 'Ryan', 'Robinson', 'Kelly', 'King', 'Davis', 'Wright', 'Evans', 'Roberts', 'Green', 'Hall', 'Wood', 'Jackson', 'Clarke', 'Mitchell']
        },
        UA: {
            male: ['Олександр', 'Максим', 'Артем', 'Дмитро', 'Андрій', 'Богдан', 'Владислав', 'Назар', 'Іван', 'Микита', 'Олексій', 'Денис', 'Євген', 'Віталій', 'Сергій', 'Роман', 'Ярослав', 'Михайло', 'Павло', 'Василь', 'Тарас', 'Петро', 'Ігор', 'Віктор', 'Юрій', 'Володимир', 'Олег', 'Станіслав', 'Григорій', 'Анатолій', 'Костянтин', 'Валерій', 'Леонід', 'Геннадій', 'Борис', 'Степан', 'Федір', 'Антон', 'Данило', 'Марко', 'Тимофій', 'Матвій', 'Давид', 'Арсен', 'Кирило', 'Нікіта', 'Єгор', 'Вадим', 'Руслан', 'Святослав'],
            female: ['Анастасія', 'Марія', 'Софія', 'Вікторія', 'Дарина', 'Олена', 'Катерина', 'Юлія', 'Ірина', 'Наталія', 'Тетяна', 'Оксана', 'Людмила', 'Ольга', 'Світлана', 'Євгенія', 'Анна', 'Аліна', 'Діана', 'Карина', 'Кристина', 'Яна', 'Альона', 'Надія', 'Валентина', 'Галина', 'Лариса', 'Лілія', 'Марина', 'Ніна', 'Поліна', 'Злата', 'Мілана', 'Ангеліна', 'Вероніка', 'Єлизавета', 'Варвара', 'Соломія', 'Уляна', 'Христина', 'Аріна', 'Валерія', 'Дарʼя', 'Емілія', 'Єва', 'Камілла', 'Маргарита', 'Олеся', 'Таїсія', 'Яніна'],
            last: ['Шевченко', 'Коваленко', 'Бондаренко', 'Ткаченко', 'Кравченко', 'Олійник', 'Шевчук', 'Поліщук', 'Бойко', 'Мельник', 'Пономаренко', 'Савченко', 'Лисенко', 'Павленко', 'Кузьменко', 'Петренко', 'Мороз', 'Левченко', 'Руденко', 'Костенко', 'Гончаренко', 'Марченко', 'Клименко', 'Назаренко', 'Сидоренко', 'Федоренко', 'Василенко', 'Тимошенко', 'Герасименко', 'Яковенко']
        },
        VN: {
            male: ['Minh', 'Hoàng', 'Hùng', 'Đức', 'Tuấn', 'Anh', 'Quang', 'Thành', 'Long', 'Hải', 'Dũng', 'Nam', 'Tùng', 'Hưng', 'Phong', 'Bảo', 'Khoa', 'Trung', 'Kiên', 'Đạt', 'Hiếu', 'Vinh', 'Phúc', 'Tâm', 'Thắng', 'Sơn', 'Cường', 'Khánh', 'Nghĩa', 'Dương', 'Tiến', 'An', 'Toàn', 'Vũ', 'Hào', 'Khang', 'Lâm', 'Tú', 'Việt', 'Trí', 'Thiên', 'Nhân', 'Quân', 'Phát', 'Triều', 'Kiệt', 'Nguyên', 'Huy', 'Đăng', 'Bình'],
            female: ['Anh', 'Hương', 'Lan', 'Linh', 'Mai', 'Ngọc', 'Phương', 'Thảo', 'Trang', 'Uyên', 'Hà', 'Hạnh', 'Hiền', 'Hồng', 'Huyền', 'Khánh', 'Loan', 'My', 'Nga', 'Nhung', 'Oanh', 'Quỳnh', 'Thu', 'Thuỷ', 'Trâm', 'Trinh', 'Vân', 'Xuân', 'Yến', 'Dung', 'Giang', 'Hằng', 'Lệ', 'Ly', 'Minh', 'Nhi', 'Phượng', 'Quyên', 'Sen', 'Thư', 'Tiên', 'Tuyết', 'Vi', 'Vy', 'Chi', 'Diệu', 'Đào', 'Kim', 'Lam', 'Thanh'],
            last: ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Huỳnh', 'Phan', 'Vũ', 'Võ', 'Đặng', 'Bùi', 'Đỗ', 'Hồ', 'Ngô', 'Dương', 'Lý', 'Đinh', 'Trương', 'Cao', 'Lương', 'Tô', 'Đoàn', 'Lưu', 'Chu', 'Hà', 'Tăng', 'Mai', 'Tạ', 'Thái', 'Trịnh']
        },
        MY: {
            male: ['Ahmad', 'Muhammad', 'Mohd', 'Abdul', 'Ali', 'Mohamad', 'Azman', 'Hafiz', 'Farid', 'Hakim', 'Irfan', 'Amir', 'Wei Ming', 'Jun Wei', 'Jia Wei', 'Zhi Wei', 'Arjun', 'Raj', 'Vikram', 'Brandon', 'Ryan', 'Justin', 'Marcus', 'Ethan', 'Jayden', 'Daniel', 'Nicholas', 'Lucas', 'Caleb', 'Sanjay'],
            female: ['Nur', 'Siti', 'Nurul', 'Fatimah', 'Aisyah', 'Aisha', 'Farah', 'Sarah', 'Xin Yi', 'Jia Ying', 'Hui Min', 'Priya', 'Lakshmi', 'Divya', 'Rachel', 'Michelle', 'Joanne', 'Amanda', 'Nicole', 'Cheryl', 'Samantha', 'Ashley', 'Emily', 'Sophia', 'Hana', 'Amira', 'Ain', 'Nadia', 'Mei Ling', 'Li Hua'],
            last: ['Abdullah', 'Rahman', 'Hassan', 'Ibrahim', 'Mohamed', 'Ahmad', 'Ali', 'Othman', 'Ismail', 'Yusof', 'Tan', 'Lim', 'Lee', 'Ng', 'Wong', 'Goh', 'Chua', 'Ong', 'Raj', 'Kumar', 'Singh', 'Krishnan', 'Pillai', 'Nair', 'Menon', 'Rajan', 'Subramaniam', 'Naidu', 'Koh', 'Teo']
        }
    },

    // Real addresses (street, city, state/province, zipCode)
    addresses: {
        ID: [
            { street: 'Jl. Sudirman No. 45', city: 'Jakarta Pusat', state: 'DKI Jakarta', zip: '10210' },
            { street: 'Jl. Thamrin No. 12', city: 'Jakarta Pusat', state: 'DKI Jakarta', zip: '10350' },
            { street: 'Jl. Gatot Subroto Kav. 23', city: 'Jakarta Selatan', state: 'DKI Jakarta', zip: '12930' },
            { street: 'Jl. Asia Afrika No. 65', city: 'Bandung', state: 'Jawa Barat', zip: '40112' },
            { street: 'Jl. Braga No. 38', city: 'Bandung', state: 'Jawa Barat', zip: '40111' },
            { street: 'Jl. Dago No. 123', city: 'Bandung', state: 'Jawa Barat', zip: '40135' },
            { street: 'Jl. Pemuda No. 78', city: 'Surabaya', state: 'Jawa Timur', zip: '60271' },
            { street: 'Jl. Tunjungan No. 56', city: 'Surabaya', state: 'Jawa Timur', zip: '60275' },
            { street: 'Jl. Darmo No. 89', city: 'Surabaya', state: 'Jawa Timur', zip: '60264' },
            { street: 'Jl. Malioboro No. 15', city: 'Yogyakarta', state: 'DI Yogyakarta', zip: '55213' },
            { street: 'Jl. Solo No. 42', city: 'Yogyakarta', state: 'DI Yogyakarta', zip: '55131' },
            { street: 'Jl. Prawirotaman No. 30', city: 'Yogyakarta', state: 'DI Yogyakarta', zip: '55153' },
            { street: 'Jl. Pandanaran No. 67', city: 'Semarang', state: 'Jawa Tengah', zip: '50134' },
            { street: 'Jl. Simpang Lima No. 21', city: 'Semarang', state: 'Jawa Tengah', zip: '50241' },
            { street: 'Jl. Teuku Umar No. 34', city: 'Denpasar', state: 'Bali', zip: '80114' },
            { street: 'Jl. Sunset Road No. 99', city: 'Kuta', state: 'Bali', zip: '80361' },
            { street: 'Jl. Raya Ubud No. 45', city: 'Ubud', state: 'Bali', zip: '80571' },
            { street: 'Jl. Diponegoro No. 52', city: 'Medan', state: 'Sumatera Utara', zip: '20152' },
            { street: 'Jl. Imam Bonjol No. 76', city: 'Medan', state: 'Sumatera Utara', zip: '20112' },
            { street: 'Jl. Sultan Hasanuddin No. 47', city: 'Makassar', state: 'Sulawesi Selatan', zip: '90114' },
            { street: 'Jl. Pengayoman No. 18', city: 'Makassar', state: 'Sulawesi Selatan', zip: '90231' },
            { street: 'Jl. Merdeka No. 61', city: 'Palembang', state: 'Sumatera Selatan', zip: '30129' },
            { street: 'Jl. Raya Serpong No. 100', city: 'Tangerang Selatan', state: 'Banten', zip: '15310' },
            { street: 'Jl. BSD Boulevard No. 25', city: 'Tangerang Selatan', state: 'Banten', zip: '15321' },
            { street: 'Jl. Margonda Raya No. 88', city: 'Depok', state: 'Jawa Barat', zip: '16431' },
            { street: 'Jl. Pajajaran No. 63', city: 'Bogor', state: 'Jawa Barat', zip: '16143' },
            { street: 'Jl. Ahmad Yani No. 111', city: 'Bekasi', state: 'Jawa Barat', zip: '17141' },
            { street: 'Jl. Ijen No. 17', city: 'Malang', state: 'Jawa Timur', zip: '65119' },
            { street: 'Jl. Setiabudi No. 191', city: 'Bandung', state: 'Jawa Barat', zip: '40154' },
            { street: 'Jl. Kemang Raya No. 45', city: 'Jakarta Selatan', state: 'DKI Jakarta', zip: '12730' }
        ],
        US: [
            { street: '350 5th Avenue', city: 'New York', state: 'New York', zip: '10118' },
            { street: '30 Rockefeller Plaza', city: 'New York', state: 'New York', zip: '10112' },
            { street: '1600 Broadway', city: 'New York', state: 'New York', zip: '10019' },
            { street: '1 Infinite Loop', city: 'Cupertino', state: 'California', zip: '95014' },
            { street: '1600 Amphitheatre Parkway', city: 'Mountain View', state: 'California', zip: '94043' },
            { street: '1355 Market Street', city: 'San Francisco', state: 'California', zip: '94103' },
            { street: '233 S Wacker Drive', city: 'Chicago', state: 'Illinois', zip: '60606' },
            { street: '875 N Michigan Avenue', city: 'Chicago', state: 'Illinois', zip: '60611' },
            { street: '2000 McKinney Avenue', city: 'Dallas', state: 'Texas', zip: '75201' },
            { street: '600 Travis Street', city: 'Houston', state: 'Texas', zip: '77002' },
            { street: '3033 N Central Avenue', city: 'Phoenix', state: 'Arizona', zip: '85012' },
            { street: '555 California Street', city: 'San Francisco', state: 'California', zip: '94104' },
            { street: '701 1st Avenue', city: 'Seattle', state: 'Washington', zip: '98104' },
            { street: '1 Microsoft Way', city: 'Redmond', state: 'Washington', zip: '98052' },
            { street: '1601 Vine Street', city: 'Denver', state: 'Colorado', zip: '80202' },
            { street: '200 Clarendon Street', city: 'Boston', state: 'Massachusetts', zip: '02116' },
            { street: '1000 Brickell Avenue', city: 'Miami', state: 'Florida', zip: '33131' },
            { street: '300 S Grand Avenue', city: 'Los Angeles', state: 'California', zip: '90071' },
            { street: '500 E Pratt Street', city: 'Baltimore', state: 'Maryland', zip: '21202' },
            { street: '1 Coca-Cola Plaza', city: 'Atlanta', state: 'Georgia', zip: '30313' }
        ],
        UK: [
            { street: '221B Baker Street', city: 'London', state: 'Greater London', zip: 'NW1 6XE' },
            { street: '10 Downing Street', city: 'London', state: 'Greater London', zip: 'SW1A 2AA' },
            { street: '1 Canada Square', city: 'London', state: 'Greater London', zip: 'E14 5AB' },
            { street: '30 St Mary Axe', city: 'London', state: 'Greater London', zip: 'EC3A 8BF' },
            { street: '1 Brindleyplace', city: 'Birmingham', state: 'West Midlands', zip: 'B1 2LP' },
            { street: '1 Spinningfields', city: 'Manchester', state: 'Greater Manchester', zip: 'M3 3EB' },
            { street: '1 Park Row', city: 'Leeds', state: 'West Yorkshire', zip: 'LS1 5AB' },
            { street: '1 Mann Island', city: 'Liverpool', state: 'Merseyside', zip: 'L3 1BP' },
            { street: '1 Temple Quay', city: 'Bristol', state: 'Somerset', zip: 'BS1 6DZ' },
            { street: '1 Princes Street', city: 'Edinburgh', state: 'Scotland', zip: 'EH2 2EQ' },
            { street: '1 George Square', city: 'Glasgow', state: 'Scotland', zip: 'G2 1AL' },
            { street: '1 Callaghan Square', city: 'Cardiff', state: 'Wales', zip: 'CF10 5BT' },
            { street: '1 Castle Street', city: 'Cambridge', state: 'Cambridgeshire', zip: 'CB3 0AH' },
            { street: '1 Broad Street', city: 'Oxford', state: 'Oxfordshire', zip: 'OX1 3AS' },
            { street: '1 The Quay', city: 'Newcastle', state: 'Tyne and Wear', zip: 'NE1 3DE' }
        ],
        KR: [
            { street: '세종대로 110', city: '중구', state: '서울특별시', zip: '04524' },
            { street: '테헤란로 521', city: '강남구', state: '서울특별시', zip: '06164' },
            { street: '삼성로 512', city: '강남구', state: '서울특별시', zip: '06196' },
            { street: '홍대입구로 24', city: '마포구', state: '서울특별시', zip: '04066' },
            { street: '여의대로 24', city: '영등포구', state: '서울특별시', zip: '07320' },
            { street: '명동길 73', city: '중구', state: '서울특별시', zip: '04536' },
            { street: '종로 33', city: '종로구', state: '서울특별시', zip: '03182' },
            { street: '해운대해변로 264', city: '해운대구', state: '부산광역시', zip: '48099' },
            { street: '센텀중앙로 48', city: '해운대구', state: '부산광역시', zip: '48058' },
            { street: '동성로 39', city: '중구', state: '대구광역시', zip: '41932' },
            { street: '충장로 54', city: '동구', state: '광주광역시', zip: '61475' },
            { street: '연수로 291', city: '연수구', state: '인천광역시', zip: '21984' },
            { street: '정조로 900', city: '팔달구', state: '수원시', zip: '16490' },
            { street: '판교역로 192', city: '분당구', state: '성남시', zip: '13524' },
            { street: '제주로 115', city: '연동', state: '제주특별자치도', zip: '63139' }
        ],
        SG: [
            { street: '1 Raffles Place', city: 'Raffles Place', state: 'Central Region', zip: '048616' },
            { street: '1 Marina Boulevard', city: 'Marina Bay', state: 'Central Region', zip: '018989' },
            { street: '10 Bayfront Avenue', city: 'Marina Bay', state: 'Central Region', zip: '018956' },
            { street: '2 Orchard Turn', city: 'Orchard', state: 'Central Region', zip: '238801' },
            { street: '290 Orchard Road', city: 'Orchard', state: 'Central Region', zip: '238859' },
            { street: '1 Harbourfront Walk', city: 'HarbourFront', state: 'South Region', zip: '098585' },
            { street: '26 Sentosa Gateway', city: 'Sentosa', state: 'South Region', zip: '098138' },
            { street: '3 Temasek Boulevard', city: 'Suntec City', state: 'Central Region', zip: '038983' },
            { street: '5 Changi Business Park', city: 'Changi', state: 'East Region', zip: '486040' },
            { street: '21 Nanyang Link', city: 'Jurong West', state: 'West Region', zip: '637371' },
            { street: '10 Tampines Central 1', city: 'Tampines', state: 'East Region', zip: '529536' },
            { street: '1 Woodlands Square', city: 'Woodlands', state: 'North Region', zip: '738099' },
            { street: '76 Jurong Gateway Road', city: 'Jurong East', state: 'West Region', zip: '608533' },
            { street: '9 Bishan Place', city: 'Bishan', state: 'Central Region', zip: '579837' },
            { street: '311 New Upper Changi Road', city: 'Bedok', state: 'East Region', zip: '467360' }
        ],
        AU: [
            { street: '1 Macquarie Place', city: 'Sydney', state: 'New South Wales', zip: '2000' },
            { street: '200 George Street', city: 'Sydney', state: 'New South Wales', zip: '2000' },
            { street: '101 Collins Street', city: 'Melbourne', state: 'Victoria', zip: '3000' },
            { street: '500 Bourke Street', city: 'Melbourne', state: 'Victoria', zip: '3000' },
            { street: '1 Eagle Street', city: 'Brisbane', state: 'Queensland', zip: '4000' },
            { street: '480 Queen Street', city: 'Brisbane', state: 'Queensland', zip: '4000' },
            { street: '152 St Georges Terrace', city: 'Perth', state: 'Western Australia', zip: '6000' },
            { street: '91 King William Street', city: 'Adelaide', state: 'South Australia', zip: '5000' },
            { street: '111 Macquarie Street', city: 'Hobart', state: 'Tasmania', zip: '7000' },
            { street: '1 London Circuit', city: 'Canberra', state: 'Australian Capital Territory', zip: '2601' },
            { street: '1 Mitchell Street', city: 'Darwin', state: 'Northern Territory', zip: '0800' },
            { street: '1 Circular Quay', city: 'Sydney', state: 'New South Wales', zip: '2000' },
            { street: '360 Collins Street', city: 'Melbourne', state: 'Victoria', zip: '3000' },
            { street: '1 William Street', city: 'Brisbane', state: 'Queensland', zip: '4000' },
            { street: '1 Salamanca Place', city: 'Hobart', state: 'Tasmania', zip: '7000' }
        ],
        UA: [
            { street: 'вул. Хрещатик, 22', city: 'Київ', state: 'Київська область', zip: '01001' },
            { street: 'вул. Велика Васильківська, 100', city: 'Київ', state: 'Київська область', zip: '03150' },
            { street: 'просп. Перемоги, 37', city: 'Київ', state: 'Київська область', zip: '03056' },
            { street: 'вул. Дерибасівська, 14', city: 'Одеса', state: 'Одеська область', zip: '65026' },
            { street: 'просп. Свободи, 28', city: 'Львів', state: 'Львівська область', zip: '79008' },
            { street: 'пл. Ринок, 1', city: 'Львів', state: 'Львівська область', zip: '79008' },
            { street: 'вул. Сумська, 37', city: 'Харків', state: 'Харківська область', zip: '61002' },
            { street: 'пл. Свободи, 4', city: 'Харків', state: 'Харківська область', zip: '61022' },
            { street: 'просп. Дмитра Яворницького, 50', city: 'Дніпро', state: 'Дніпропетровська область', zip: '49000' },
            { street: 'вул. Соборна, 112', city: 'Вінниця', state: 'Вінницька область', zip: '21050' },
            { street: 'вул. Небесної Сотні, 19', city: 'Чернівці', state: 'Чернівецька область', zip: '58000' },
            { street: 'вул. Незалежності, 31', city: 'Івано-Франківськ', state: 'Івано-Франківська область', zip: '76000' },
            { street: 'просп. Миру, 45', city: 'Рівне', state: 'Рівненська область', zip: '33014' },
            { street: 'вул. Лесі Українки, 26', city: 'Луцьк', state: 'Волинська область', zip: '43000' },
            { street: 'вул. Данила Галицького, 19', city: 'Тернопіль', state: 'Тернопільська область', zip: '46001' }
        ],
        VN: [
            { street: '1 Lê Duẩn', city: 'Quận 1', state: 'TP. Hồ Chí Minh', zip: '700000' },
            { street: '135 Nam Kỳ Khởi Nghĩa', city: 'Quận 1', state: 'TP. Hồ Chí Minh', zip: '700000' },
            { street: '81-85 Hàm Nghi', city: 'Quận 1', state: 'TP. Hồ Chí Minh', zip: '700000' },
            { street: '1 Phố Tràng Tiền', city: 'Quận Hoàn Kiếm', state: 'Hà Nội', zip: '100000' },
            { street: '22 Phố Hai Bà Trưng', city: 'Quận Hoàn Kiếm', state: 'Hà Nội', zip: '100000' },
            { street: '239 Xuân Thủy', city: 'Quận Cầu Giấy', state: 'Hà Nội', zip: '100000' },
            { street: '23 Trần Phú', city: 'Quận Hải Châu', state: 'Đà Nẵng', zip: '550000' },
            { street: '10 Trần Hưng Đạo', city: 'Phường Minh An', state: 'Hội An', zip: '560000' },
            { street: '80 Trần Hưng Đạo', city: 'Thành phố Huế', state: 'Thừa Thiên Huế', zip: '530000' },
            { street: '22 Trần Phú', city: 'Nha Trang', state: 'Khánh Hòa', zip: '650000' },
            { street: '15 Đường 3 Tháng 2', city: 'TP. Cần Thơ', state: 'Cần Thơ', zip: '900000' },
            { street: '35 Hạ Long', city: 'TP. Hạ Long', state: 'Quảng Ninh', zip: '200000' },
            { street: '10 Trần Hưng Đạo', city: 'TP. Vũng Tàu', state: 'Bà Rịa - Vũng Tàu', zip: '790000' },
            { street: '15 Nguyễn An Ninh', city: 'TP. Đà Lạt', state: 'Lâm Đồng', zip: '670000' },
            { street: '20 Nguyễn Huệ', city: 'TP. Quy Nhơn', state: 'Bình Định', zip: '590000' }
        ],
        MY: [
            { street: '1 Jalan Sultan Ismail', city: 'Kuala Lumpur', state: 'Wilayah Persekutuan', zip: '50250' },
            { street: '100 Jalan Ampang', city: 'Kuala Lumpur', state: 'Wilayah Persekutuan', zip: '50450' },
            { street: 'Menara KLCC, Jalan KLCC', city: 'Kuala Lumpur', state: 'Wilayah Persekutuan', zip: '50088' },
            { street: '168 Jalan Bukit Bintang', city: 'Kuala Lumpur', state: 'Wilayah Persekutuan', zip: '55100' },
            { street: '1 Leboh Pasar Besar', city: 'George Town', state: 'Pulau Pinang', zip: '10050' },
            { street: '2 Persiaran Gurney', city: 'George Town', state: 'Pulau Pinang', zip: '10250' },
            { street: '1 Jalan Wong Ah Fook', city: 'Johor Bahru', state: 'Johor', zip: '80000' },
            { street: '1 Jalan Putra', city: 'Putrajaya', state: 'Wilayah Persekutuan', zip: '62100' },
            { street: '1 Persiaran Cyberpoint', city: 'Cyberjaya', state: 'Selangor', zip: '63000' },
            { street: '1 Persiaran Bandar Utama', city: 'Bandar Utama', state: 'Selangor', zip: '47800' },
            { street: '1 Jalan Tunku Abdul Rahman', city: 'Kuching', state: 'Sarawak', zip: '93100' },
            { street: '1 Jalan Gaya', city: 'Kota Kinabalu', state: 'Sabah', zip: '88000' },
            { street: '1 Jalan Hang Tuah', city: 'Melaka', state: 'Melaka', zip: '75300' },
            { street: '1 Jalan Raja', city: 'Ipoh', state: 'Perak', zip: '30000' },
            { street: '1 Jalan Langkawi', city: 'Kuah', state: 'Kedah', zip: '07000' }
        ]
    },

    // Utility functions
    utils: {
        random: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,
        randomItem: (arr) => arr[Math.floor(Math.random() * arr.length)],
        formatPhone: (format) => format.replace(/#/g, () => Math.floor(Math.random() * 10))
    },

    // Main generate function - simplified output
    generate(countryCode = 'ID', gender = null, lang = 'id') {
        const code = countryCode.toUpperCase();
        const country = this.countries[code] || this.countries.ID;
        const namesData = this.names[code] || this.names.ID;
        const addressList = this.addresses[code] || this.addresses.ID;

        const selectedGender = gender || (Math.random() > 0.5 ? 'male' : 'female');
        const firstName = this.utils.randomItem(namesData[selectedGender]);
        const lastName = this.utils.randomItem(namesData.last);
        const address = this.utils.randomItem(addressList);

        return {
            // Core fields yang diminta
            firstName: firstName,
            lastName: lastName,
            fullName: `${firstName} ${lastName}`,
            address: address.street,
            city: address.city,
            state: address.state,        // Province/State
            province: address.state,     // Alias untuk state
            zipCode: address.zip,
            postalCode: address.zip,     // Alias untuk zipCode

            // Country info dengan multi-language
            country: country.code,
            countryCode: country.code,
            countryName: country.name[lang] || country.name.en,
            countryNameEn: country.name.en,
            countryNameId: country.name.id,
            countryNameNative: country.name.native,
            countryFlag: country.flag,

            // Extra useful fields
            phone: this.utils.formatPhone(country.phoneFormat),
            fullAddress: `${address.street}, ${address.city}, ${address.state} ${address.zip}`,

            // Metadata
            _generated: new Date().toISOString(),
            _country: code
        };
    },

    getCountryList(lang = 'id') {
        return Object.keys(this.countries).map(code => ({
            code: code,
            flag: this.countries[code].flag,
            name: this.countries[code].name[lang] || this.countries[code].name.en,
            nameEn: this.countries[code].name.en,
            nameId: this.countries[code].name.id
        }));
    }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FakexyGenerator;
}
