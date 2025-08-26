import { jobs } from "../../data"; 
type Props = {
  params: { id: string }; 
};

export default function DetailJob({ params }: Props) { 
  const filterjob = jobs.filter(Boolean);
  const jobId = Number(params.id); 
  const job = filterjob.find((j) => j.id === jobId);

  if (!job) { 
    return (
      <div className="">
        <h1 className="">
          Không tìm thấy công việc
        </h1>
      </div>
    );
  }
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white shadow-lg rounded-2xl p-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          {job.namejob}
        </h1>
        <div className="space-y-2 text-gray-700">
          <p>💰 <strong>Thu nhập:</strong> {job.salary}</p>
          <p>📍 <strong>Địa điểm:</strong> TP Hồ Chí Minh</p>
          <p>💼 <strong>Kinh nghiệm:</strong> {job.experience}</p>
          <p>⏰ <strong>Hạn nộp:</strong> {job.date}</p>
        </div>
        <button
          className="mt-6 bg-blue-600 text-white py-2 px-4 rounded-xl "
        >
          Ứng tuyển ngay
        </button>
      </div>
      <div className="bg-white shadow-md rounded-2xl p-6 mb-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          Mô tả công việc
        </h2>
        <p className="text-gray-600 leading-relaxed">
          {job.describe}
        </p>
      </div>

    </div>
  );
}
