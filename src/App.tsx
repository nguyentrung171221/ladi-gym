import { motion, useScroll, useTransform } from "motion/react";
import { 
  ArrowRight, 
  Dumbbell, 
  Users, 
  Clock, 
  Trophy, 
  Activity, 
  Menu, 
  X,
  Instagram,
  Facebook,
  Youtube,
  Zap,
  MapPin,
  Phone
} from "lucide-react";
import { useState, useRef } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand rounded-full flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-display font-bold tracking-tight lowercase">trungntgym</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10">
            <a href="#about" className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 hover:text-brand transition-colors">Giới thiệu</a>
            <a href="#classes" className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 hover:text-brand transition-colors">Lớp học</a>
            <a href="#schedule" className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 hover:text-brand transition-colors">Lịch tập</a>
            <a href="#calculator" className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 hover:text-brand transition-colors">Công cụ</a>
            <a href="#membership" className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 hover:text-brand transition-colors">Hội viên</a>
            <button className="px-6 py-2.5 bg-brand text-white text-[11px] font-bold uppercase tracking-widest rounded-full hover:opacity-90 transition-all">
              Tham gia ngay
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-brand">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-zinc-100 px-4 pt-2 pb-8 space-y-4"
        >
          <a href="#about" className="block text-sm font-bold uppercase tracking-widest text-zinc-500">Giới thiệu</a>
          <a href="#classes" className="block text-sm font-bold uppercase tracking-widest text-zinc-500">Lớp học</a>
          <a href="#schedule" className="block text-sm font-bold uppercase tracking-widest text-zinc-500">Lịch tập</a>
          <a href="#calculator" className="block text-sm font-bold uppercase tracking-widest text-zinc-500">Công cụ</a>
          <a href="#membership" className="block text-sm font-bold uppercase tracking-widest text-zinc-500">Hội viên</a>
          <button className="w-full py-4 bg-brand text-white font-bold uppercase tracking-widest rounded-xl">
            Tham gia ngay
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#fcfcf9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 bg-zinc-100 text-zinc-500 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full mb-8">
              Phòng tập Fitness Cao cấp
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-bold text-brand leading-[1.05] tracking-tight mb-8">
              Nâng tầm <br />
              <span className="text-zinc-300 italic">Chuyển động.</span>
            </h1>
            <p className="text-lg text-zinc-500 mb-10 max-w-lg leading-relaxed">
              trungntgym là không gian tối giản dành cho tập luyện hiệu suất cao và sức khỏe toàn diện. Trải nghiệm sự tinh tế trong thể hình.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button className="w-full sm:w-auto px-10 py-4 bg-brand text-white font-bold uppercase tracking-widest rounded-full hover:opacity-90 transition-all flex items-center justify-center gap-3 group">
                Bắt đầu ngay
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto px-10 py-4 bg-white text-brand font-bold uppercase tracking-widest border border-zinc-200 rounded-full hover:bg-zinc-50 transition-all">
                Khám phá lớp học
              </button>
            </div>
          </motion.div>

          <motion.div 
            style={{ y, opacity }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-zinc-200">
              <img 
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop" 
                alt="Gym Aesthetic" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 hidden lg:block p-8 bg-white rounded-3xl shadow-xl border border-zinc-50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-beige rounded-full flex items-center justify-center">
                  <Activity className="w-6 h-6 text-brand" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Hội viên hoạt động</p>
                  <p className="text-xl font-bold text-brand">1,200+</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-beige/50 -z-10" />
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: "Thiết bị hiện đại", value: "150+" },
    { label: "HLV Chuyên gia", value: "25+" },
    { label: "Lớp học hàng tuần", value: "80+" },
    { label: "Diện tích phòng", value: "2k m²" }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-2 tracking-tight text-brand">{stat.value}</h3>
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Dumbbell className="w-6 h-6" />,
      title: "Tập luyện sức mạnh",
      desc: "Thiết bị chọn lọc cho tập luyện chức năng và nâng tạ truyền thống."
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: "Cardio & Linh hoạt",
      desc: "Máy móc cao cấp và không gian riêng cho yoga và vận động linh hoạt."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Buổi tập cộng đồng",
      desc: "Các lớp học nhóm nhỏ được thiết kế để kết nối và đạt kết quả."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Huấn luyện cá nhân",
      desc: "Tiếp cận dựa trên dữ liệu để giúp bạn đạt được tiềm năng tối đa."
    }
  ];

  return (
    <section id="about" className="py-32 bg-beige/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative aspect-square rounded-[2.5rem] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2075&auto=format&fit=crop" 
                alt="Studio Interior" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400 mb-6 block">Phòng tập</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-brand tracking-tight mb-10 leading-tight">
              Không gian tối giản. <br />
              Kết quả <span className="text-zinc-300 italic">Tối đa.</span>
            </h2>
            <p className="text-zinc-500 text-lg mb-12 leading-relaxed">
              Tại trungntgym, chúng tôi tin vào việc loại bỏ những tạp âm. Phòng tập của chúng tôi được thiết kế để cung cấp một môi trường tập trung, nơi bạn có thể kết nối với cơ thể và vượt qua giới hạn của chính mình.
            </p>
            <div className="grid sm:grid-cols-2 gap-10">
              {services.map((service, index) => (
                <div key={index} className="group">
                  <div className="mb-4 text-brand group-hover:text-zinc-400 transition-colors">
                    {service.icon}
                  </div>
                  <h4 className="text-sm font-bold uppercase tracking-tight mb-2">{service.title}</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Classes = () => {
  const classes = [
    { name: "Giờ cao điểm", time: "07:00 AM", level: "Nâng cao", img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop" },
    { name: "Zen Flow", time: "09:00 AM", level: "Mọi cấp độ", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2020&auto=format&fit=crop" },
    { name: "HIIT Core", time: "05:00 PM", level: "Trung cấp", img: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=2070&auto=format&fit=crop" },
    { name: "Strength Lab", time: "06:30 PM", level: "Nâng cao", img: "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=2070&auto=format&fit=crop" }
  ];

  return (
    <section id="classes" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400 mb-6 block">Lớp học của chúng tôi</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-brand tracking-tight leading-tight">
              Các buổi tập <span className="text-zinc-300 italic">Chọn lọc.</span>
            </h2>
          </div>
          <button className="text-[10px] font-bold uppercase tracking-[0.2em] border-b border-brand pb-2 hover:text-zinc-400 hover:border-zinc-400 transition-all">
            Lịch trình đầy đủ
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {classes.map((item, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -8 }}
              className="relative aspect-[3/4] group overflow-hidden rounded-3xl"
            >
              <img 
                src={item.img} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-2">{item.time} • {item.level}</p>
                <h3 className="text-xl font-display font-bold uppercase tracking-tight text-white">{item.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WorkoutSchedule = () => {
  const [activeDay, setActiveDay] = useState(0);

  const schedule = [
    {
      day: "Thứ Hai",
      focus: "Ngực & Tay sau",
      exercises: [
        { name: "Đẩy ngực tạ đòn", sets: "4", reps: "8-10" },
        { name: "Đẩy ngực trên tạ đơn", sets: "3", reps: "10-12" },
        { name: "Ép ngực cáp", sets: "3", reps: "15" },
        { name: "Kéo cáp tay sau", sets: "4", reps: "12-15" },
        { name: "Xà kép (có tạ)", sets: "3", reps: "Đến khi mỏi" }
      ]
    },
    {
      day: "Thứ Ba",
      focus: "Lưng & Tay trước",
      exercises: [
        { name: "Deadlifts", sets: "3", reps: "5" },
        { name: "Hít xà", sets: "4", reps: "8-10" },
        { name: "Kéo tạ đòn gập người", sets: "3", reps: "10-12" },
        { name: "Cuốn tạ đòn tay trước", sets: "4", reps: "10" },
        { name: "Cuốn tạ đơn búa", sets: "3", reps: "12" }
      ]
    },
    {
      day: "Thứ Tư",
      focus: "Chân & Bắp chân",
      exercises: [
        { name: "Gánh tạ đòn (Squats)", sets: "4", reps: "6-8" },
        { name: "Đạp giá (Leg Press)", sets: "3", reps: "12-15" },
        { name: "Đá đùi trước", sets: "3", reps: "15" },
        { name: "Móc đùi sau", sets: "3", reps: "15" },
        { name: "Nhón bắp chân đứng", sets: "4", reps: "20" }
      ]
    },
    {
      day: "Thứ Năm",
      focus: "Vai & Cơ bụng",
      exercises: [
        { name: "Đẩy vai tạ đòn", sets: "4", reps: "8-10" },
        { name: "Dang tạ đơn sang ngang", sets: "4", reps: "15-20" },
        { name: "Nâng tạ đơn phía trước", sets: "3", reps: "12" },
        { name: "Đu xà nâng chân", sets: "4", reps: "15" },
        { name: "Plank", sets: "3", reps: "60 giây" }
      ]
    },
    {
      day: "Thứ Sáu",
      focus: "Tay & Cardio",
      exercises: [
        { name: "Đẩy ngực hẹp tay", sets: "3", reps: "10" },
        { name: "Cuốn tạ trên ghế dốc", sets: "3", reps: "12" },
        { name: "Kéo cáp qua đầu", sets: "3", reps: "12" },
        { name: "Cuốn tạ tập trung", sets: "3", reps: "12" },
        { name: "Chạy nước rút HIIT", sets: "1", reps: "15 phút" }
      ]
    },
    {
      day: "Thứ Bảy",
      focus: "Toàn thân / Nhóm cơ yếu",
      exercises: [
        { name: "Clean & Press", sets: "3", reps: "8" },
        { name: "Chùng chân (Lunges)", sets: "3", reps: "12 mỗi chân" },
        { name: "Kéo dây thừng mặt", sets: "4", reps: "15" },
        { name: "Đi bộ xách tạ", sets: "3", reps: "40m" },
        { name: "Đập dây thừng", sets: "3", reps: "45 giây" }
      ]
    },
    {
      day: "Chủ Nhật",
      focus: "Nghỉ ngơi & Phục hồi",
      exercises: [
        { name: "Giãn cơ nhẹ nhàng", sets: "-", reps: "20 phút" },
        { name: "Lăn bọt (Foam Rolling)", sets: "-", reps: "10 phút" },
        { name: "Đi bộ nhẹ", sets: "-", reps: "30 phút" },
        { name: "Bổ sung nước", sets: "-", reps: "Cả ngày" },
        { name: "Ngủ đủ giấc", sets: "-", reps: "8-10 tiếng" }
      ]
    }
  ];

  return (
    <section id="schedule" className="py-32 bg-beige/20 border-y border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400 mb-6 block">Chương trình tập luyện</span>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-brand tracking-tight leading-tight mb-6">
            Lịch tập <span className="text-zinc-300 italic">Hàng tuần.</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-[10px] uppercase tracking-[0.2em] font-bold">
            Một lộ trình chuyên nghiệp được thiết kế để tối đa hóa sự phát triển cơ bắp và sức mạnh.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {schedule.map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveDay(index)}
              className={`px-8 py-3 text-[10px] font-bold uppercase tracking-widest rounded-full transition-all ${
                activeDay === index 
                  ? "bg-brand text-white shadow-lg shadow-brand/10" 
                  : "bg-white text-zinc-400 border border-zinc-100 hover:text-brand hover:border-brand"
              }`}
            >
              {item.day}
            </button>
          ))}
        </div>

        <motion.div
          key={activeDay}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid lg:grid-cols-2 gap-16 items-start"
        >
          <div className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-zinc-50">
            <h3 className="text-2xl font-display font-bold text-brand tracking-tight mb-2">{schedule[activeDay].day}</h3>
            <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-12">{schedule[activeDay].focus}</p>
            
            <div className="space-y-8">
              {schedule[activeDay].exercises.map((ex, i) => (
                <div key={i} className="flex justify-between items-center border-b border-zinc-50 pb-6 group">
                  <div>
                    <h4 className="text-sm font-bold text-brand group-hover:text-zinc-400 transition-colors">{ex.name}</h4>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">{ex.sets} Hiệp</p>
                    <p className="text-xs font-bold text-brand">{ex.reps} Lần</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block relative aspect-square">
            <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden">
              <img 
                src={`https://images.unsplash.com/photo-${[
                  "1534438327276-14e5300c3a48",
                  "1526506118085-60ce8714f8c5",
                  "1534367507873-d2d7e24c797f",
                  "1541534741688-6078c6bfb5c5",
                  "1581009146145-b5ef050c2e1e",
                  "1517836357463-d25dfeac3438",
                  "1544367567-0f2fcb009e0b"
                ][activeDay]}?q=80&w=1000&auto=format&fit=crop`}
                alt={schedule[activeDay].focus}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-white/10" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const HealthCalculator = () => {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [activity, setActivity] = useState("1.2");
  const [goal, setGoal] = useState("maintain");
  const [targetWeight, setTargetWeight] = useState("");
  const [result, setResult] = useState<{ 
    bmr: number; 
    tdee: number; 
    targetCalories: number;
    dietAdvice: string;
    trainingAdvice: string;
  } | null>(null);

  const calculate = () => {
    if (!weight || !height || !age) return;
    
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);
    const act = parseFloat(activity);

    let bmr = 0;
    if (gender === "male") {
      bmr = 10 * w + 6.25 * h - 5 * a + 5;
    } else {
      bmr = 10 * w + 6.25 * h - 5 * a - 161;
    }

    const tdee = bmr * act;
    
    let targetCalories = tdee;
    let dietAdvice = "";
    let trainingAdvice = "";

    if (goal === "lose") {
      targetCalories = tdee - 500;
      dietAdvice = "Giảm 500 calo so với TDEE. Ưu tiên thực phẩm giàu protein (2g/kg trọng lượng) và chất xơ. Hạn chế tinh bột nhanh và đường.";
      trainingAdvice = "Kết hợp tập tạ (3-4 buổi) để giữ cơ và Cardio (2-3 buổi) để đốt mỡ. Ưu tiên các bài tập phức hợp.";
    } else if (goal === "gain") {
      targetCalories = tdee + 400;
      dietAdvice = "Tăng 400-500 calo so với TDEE. Bổ sung thêm tinh bột phức hợp (khoai tây, yến mạch) và chất béo tốt. Chia nhỏ thành 5-6 bữa ăn.";
      trainingAdvice = "Tập trung vào tập tạ nặng (4-5 buổi). Hạn chế Cardio cường độ cao. Ưu tiên Squat, Deadlift và Bench Press.";
    } else {
      dietAdvice = "Duy trì lượng calo bằng TDEE. Ăn uống cân bằng các nhóm chất Macro (Đạm, Đường, Béo).";
      trainingAdvice = "Tập luyện đều đặn 3-5 buổi/tuần để duy trì sức khỏe và vóc dáng hiện tại.";
    }

    setResult({ 
      bmr: Math.round(bmr), 
      tdee: Math.round(tdee), 
      targetCalories: Math.round(targetCalories),
      dietAdvice,
      trainingAdvice
    });
  };

  return (
    <section id="calculator" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400 mb-6 block">Công cụ sức khỏe</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-brand tracking-tight mb-10 leading-tight">
              Lập kế hoạch <br />
              <span className="text-zinc-300 italic">Mục tiêu.</span>
            </h2>
            <p className="text-zinc-500 text-lg mb-12 leading-relaxed">
              Nhập thông số của bạn và chọn mục tiêu mong muốn. Chúng tôi sẽ đưa ra lộ trình dinh dưỡng và tập luyện phù hợp nhất dành riêng cho bạn.
            </p>
            
            <div className="space-y-6 bg-beige/20 p-8 rounded-[2rem] border border-zinc-100">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Giới tính</label>
                  <select 
                    value={gender} 
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full bg-white border border-zinc-100 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:border-brand"
                  >
                    <option value="male">Nam</option>
                    <option value="female">Nữ</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Tuổi</label>
                  <input 
                    type="number" 
                    value={age} 
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="25"
                    className="w-full bg-white border border-zinc-100 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:border-brand"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Cân nặng (kg)</label>
                  <input 
                    type="number" 
                    value={weight} 
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="70"
                    className="w-full bg-white border border-zinc-100 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Chiều cao (cm)</label>
                  <input 
                    type="number" 
                    value={height} 
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="175"
                    className="w-full bg-white border border-zinc-100 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:border-brand"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Mục tiêu</label>
                  <select 
                    value={goal} 
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full bg-white border border-zinc-100 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:border-brand"
                  >
                    <option value="lose">Giảm cân</option>
                    <option value="maintain">Duy trì</option>
                    <option value="gain">Tăng cân</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Cân nặng mong muốn</label>
                  <input 
                    type="number" 
                    value={targetWeight} 
                    onChange={(e) => setTargetWeight(e.target.value)}
                    placeholder="65"
                    className="w-full bg-white border border-zinc-100 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:border-brand"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Mức độ vận động</label>
                <select 
                  value={activity} 
                  onChange={(e) => setActivity(e.target.value)}
                  className="w-full bg-white border border-zinc-100 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:border-brand"
                >
                  <option value="1.2">Ít vận động (Văn phòng)</option>
                  <option value="1.375">Vận động nhẹ (1-3 buổi/tuần)</option>
                  <option value="1.55">Vận động vừa (3-5 buổi/tuần)</option>
                  <option value="1.725">Vận động nặng (6-7 buổi/tuần)</option>
                  <option value="1.9">Vận động rất nặng (Vận động viên)</option>
                </select>
              </div>
              <button 
                onClick={calculate}
                className="w-full py-4 bg-brand text-white font-bold uppercase tracking-widest rounded-xl hover:opacity-90 transition-all"
              >
                Tính toán & Lập kế hoạch
              </button>
            </div>
          </div>

          <div className="relative">
            {result ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-brand text-white p-10 rounded-[2.5rem] shadow-2xl"
              >
                <h3 className="text-xl font-display font-bold mb-8 uppercase tracking-tight border-b border-white/10 pb-4">Kế hoạch dành cho bạn</h3>
                
                <div className="grid grid-cols-2 gap-6 mb-10">
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 mb-1">BMR</p>
                    <p className="text-2xl font-display font-bold">{result.bmr} <span className="text-[10px] font-sans font-medium text-white/40">kcal</span></p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 mb-1">TDEE</p>
                    <p className="text-2xl font-display font-bold">{result.tdee} <span className="text-[10px] font-sans font-medium text-white/40">kcal</span></p>
                  </div>
                </div>

                <div className="mb-10 bg-white text-brand p-8 rounded-3xl">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 mb-2">Lượng calo mục tiêu</p>
                  <p className="text-5xl font-display font-bold mb-2">{result.targetCalories} <span className="text-lg font-sans font-medium text-zinc-400">kcal/ngày</span></p>
                  <p className="text-xs font-medium italic text-zinc-500">
                    {goal === "lose" ? "Thâm hụt calo để giảm mỡ." : goal === "gain" ? "Dư thừa calo để tăng cơ." : "Duy trì vóc dáng hiện tại."}
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest mb-2">Chế độ ăn uống</h4>
                      <p className="text-xs text-white/60 leading-relaxed">{result.dietAdvice}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                      <Dumbbell className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest mb-2">Chế độ tập luyện</h4>
                      <p className="text-xs text-white/60 leading-relaxed">{result.trainingAdvice}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="aspect-square bg-beige/20 rounded-[2.5rem] border border-dashed border-zinc-200 flex flex-center items-center justify-center p-12 text-center">
                <div>
                  <Activity className="w-12 h-12 text-zinc-200 mx-auto mb-6" />
                  <p className="text-zinc-400 font-bold uppercase tracking-widest text-xs">Nhập thông tin để nhận lộ trình</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const NutritionSection = () => {
  const meals = [
    {
      time: "Bữa sáng",
      title: "Yến mạch & Trái cây",
      items: ["50g Yến mạch", "1 quả chuối", "1 muỗng Whey Protein", "Hạt hạnh nhân"],
      calories: "450 kcal"
    },
    {
      time: "Bữa trưa",
      title: "Ức gà áp chảo",
      items: ["150g Ức gà", "100g Gạo lứt", "Bông cải xanh luộc", "Salad dầu oliu"],
      calories: "550 kcal"
    },
    {
      time: "Bữa phụ",
      title: "Sữa chua Hy Lạp",
      items: ["1 hộp sữa chua", "Quả mọng (Dâu/Việt quất)", "Hạt chia"],
      calories: "200 kcal"
    },
    {
      time: "Bữa tối",
      title: "Cá hồi nướng",
      items: ["150g Cá hồi", "Măng tây nướng", "Khoai lang tím", "Rau xanh"],
      calories: "500 kcal"
    }
  ];

  return (
    <section className="py-32 bg-[#fcfcf9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400 mb-6 block">Dinh dưỡng & Giảm cân</span>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-brand tracking-tight leading-tight mb-6">
            Chế độ ăn <span className="text-zinc-300 italic">Mẫu.</span>
          </h2>
          <p className="text-zinc-500 max-w-2xl mx-auto text-sm leading-relaxed">
            Dinh dưỡng chiếm 70% thành công. Dưới đây là thực đơn mẫu giúp bạn duy trì năng lượng và giảm mỡ hiệu quả.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {meals.map((meal, index) => (
            <div key={index} className="bg-white p-8 rounded-[2rem] border border-zinc-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand mb-4 block">{meal.time}</span>
              <h4 className="text-lg font-display font-bold mb-6">{meal.title}</h4>
              <ul className="space-y-3 mb-8">
                {meal.items.map((item, i) => (
                  <li key={i} className="text-xs text-zinc-400 flex items-center gap-2">
                    <div className="w-1 h-1 bg-zinc-200 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-6 border-t border-zinc-50">
                <p className="text-xs font-bold text-brand uppercase tracking-widest">{meal.calories}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-10 bg-beige/30 rounded-[2.5rem] border border-zinc-100">
          <div className="grid lg:grid-cols-3 gap-12">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-tight mb-4 text-brand">Nguyên tắc giảm cân</h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Luôn duy trì trạng thái thâm hụt calo (Caloric Deficit). Ưu tiên thực phẩm giàu Protein để bảo vệ cơ bắp và tạo cảm giác no lâu.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-tight mb-4 text-brand">Uống đủ nước</h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Uống ít nhất 2-3 lít nước mỗi ngày. Nước giúp tăng cường trao đổi chất và hỗ trợ quá trình đào thải độc tố khi giảm mỡ.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-tight mb-4 text-brand">Ngủ đủ giấc</h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Giấc ngủ từ 7-8 tiếng là thời điểm cơ thể phục hồi và đốt mỡ hiệu quả nhất. Thiếu ngủ làm tăng hormone gây đói (Ghrelin).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const RecoverySection = () => {
  const techniques = [
    { title: "Giãn cơ tĩnh (Static Stretching)", desc: "Giữ mỗi tư thế từ 20-30 giây để kéo dài sợi cơ và giảm căng thẳng sau tập." },
    { title: "Lăn bọt (Foam Rolling)", desc: "Sử dụng con lăn để giải phóng các điểm nút thắt cơ (trigger points) và tăng lưu thông máu." },
    { title: "Trị liệu nhiệt/lạnh", desc: "Tắm nước lạnh hoặc chườm đá để giảm viêm, hoặc tắm nước ấm để thư giãn cơ bắp." },
    { title: "Vận động nhẹ (Active Recovery)", desc: "Đi bộ nhẹ nhàng hoặc bơi lội vào ngày nghỉ để duy trì sự linh hoạt." }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="aspect-video rounded-[2.5rem] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2020&auto=format&fit=crop" 
                alt="Recovery" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-6 -right-6 p-8 bg-brand text-white rounded-3xl shadow-xl">
              <Activity className="w-8 h-8 mb-2" />
              <p className="text-[10px] font-bold uppercase tracking-widest">Phục hồi hiệu quả</p>
            </div>
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400 mb-6 block">Phục hồi & Trị liệu</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-brand tracking-tight mb-10 leading-tight">
              Tối ưu hóa <br />
              <span className="text-zinc-300 italic">Sự phục hồi.</span>
            </h2>
            <div className="space-y-8">
              {techniques.map((tech, index) => (
                <div key={index} className="flex gap-6">
                  <div className="w-10 h-10 rounded-full bg-beige flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-brand">{index + 1}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-tight mb-2 text-brand">{tech.title}</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">{tech.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section id="membership" className="py-32 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-8xl font-display font-bold text-brand tracking-tight mb-10 leading-tight">
            Bắt đầu <br />
            <span className="text-zinc-200 italic">Hành trình.</span>
          </h2>
          <p className="text-lg font-medium text-zinc-400 mb-12">
            Tham gia trungntgym ngay hôm nay và trải nghiệm tiêu chuẩn mới của thể hình.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-12 py-5 bg-brand text-white font-bold uppercase tracking-widest rounded-full hover:opacity-90 transition-all shadow-xl shadow-brand/10">
              Nhận thẻ tập thử 7 ngày
            </button>
            <button className="w-full sm:w-auto px-12 py-5 bg-white text-brand font-bold uppercase tracking-widest border border-zinc-200 rounded-full hover:bg-zinc-50 transition-all">
              Xem các gói hội viên
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#fcfcf9] border-t border-zinc-100 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-brand rounded-full flex items-center justify-center">
                <Dumbbell className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-display font-bold tracking-tight lowercase">trungntgym</span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed mb-8 max-w-xs">
              Phòng tập tối giản dành cho chuyển động tinh tế và hiệu suất đỉnh cao.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-zinc-300 hover:text-brand transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-zinc-300 hover:text-brand transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-zinc-300 hover:text-brand transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand mb-8">Liên kết nhanh</h4>
            <ul className="space-y-4 text-[11px] font-bold uppercase tracking-widest text-zinc-400">
              <li><a href="#" className="hover:text-brand transition-colors">Câu chuyện</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Chương trình</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Lịch tập</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Huấn luyện</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand mb-8">Liên hệ</h4>
            <ul className="space-y-6 text-[11px] font-bold uppercase tracking-widest text-zinc-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand shrink-0" />
                <span>123 Wellness Way, <br />Studio District, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand shrink-0" />
                <span>+1 (555) TRUNG-NT</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-brand shrink-0" />
                <span>Mở cửa 24/7 cho hội viên</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand mb-8">Bản tin</h4>
            <p className="text-[11px] text-zinc-400 mb-6">Tham gia cộng đồng để nhận mẹo sức khỏe.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="EMAIL" 
                className="bg-white border border-zinc-100 text-[10px] font-bold uppercase tracking-widest px-4 py-4 w-full focus:outline-none focus:border-brand transition-all rounded-l-xl"
              />
              <button className="bg-brand text-white px-6 py-4 hover:opacity-90 transition-all rounded-r-xl">
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-12 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">
            © 2024 trungntgym. Bảo lưu mọi quyền.
          </p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-zinc-300">
            <a href="#" className="hover:text-brand transition-colors">Bảo mật</a>
            <a href="#" className="hover:text-brand transition-colors">Điều khoản</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-[#fcfcf9] selection:bg-brand selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Classes />
        <WorkoutSchedule />
        <HealthCalculator />
        <NutritionSection />
        <RecoverySection />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
