export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Nguyễn Văn A',
    role: 'Sinh viên CNTT',
    content: 'Khóa học React tuyệt vời! Giảng viên giảng rất dễ hiểu và thực tế. Tôi đã tự build được 3 project sau khi học xong.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
  },
  {
    id: '2',
    name: 'Trần Thị B',
    role: 'Freelancer Designer',
    content: 'Học JavaScript ở đây giúp tôi tự tin nhận dự án web. Hỗ trợ 24/7 rất tốt và cộng đồng học viên rất nhiệt tình.',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face',
  },
  {
    id: '3',
    name: 'Lê Văn C',
    role: 'Kỹ sư phần mềm',
    content: 'Python bootcamp chất lượng cao. Code thực tế, mentor feedback chi tiết. Đã áp dụng ngay vào công việc.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
  },
]
