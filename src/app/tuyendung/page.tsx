import Link from "next/link";
import "./globals.css";
import { jobs } from "./data";

export default function Recruitment () {
  const filterjob = jobs.filter(Boolean);
  if (filterjob.length === 0) {
    //lọc các phần tử undifined trong mảng jobs
    //nếu không có công việc nào thì hiển thị thông báo
    return (
      <div className="flex h-screen items-center justify-center">
        <h1 className="text-2xl font-semibold text-red-500">
          Không có công việc nào hiện tại
        </h1>
      </div>
    );
  }
    return (
    <div className="job-container">
      <div className="job-grid">
        {filterjob.map((job) => (
          <div key={job.id} className="job-card">
            <p className="address">TP Hồ Chí Minh</p>
            <h2 className="namejob">{job.namejob}</h2>
            <p className="job-salary">{job.salary}</p>

            <div className="job-footer">
              <p className="job-deadline">Hạn nộp: {job.date}</p>
              <button className="job-apply">Ứng tuyển →</button>
              <Link href={`/tuyendung/chitiet/${job.id}`}>
                <button className="xemchitiet">Xem Chi Tiết →</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
