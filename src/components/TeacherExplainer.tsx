export interface TeacherExplainerProps {
  courseId: string;
  courseLabel: string;
  topicTitle: string;
  intro?: string;
  color?: { bg: string; text: string };
}

export default function TeacherExplainer({
  courseLabel,
  topicTitle,
  color,
}: TeacherExplainerProps) {
  const accentColor = color?.bg || "#10b981";

  return (
    <div
      className="teacher-welcome-card mb-8 p-6 rounded-2xl border text-white shadow-xl flex items-center justify-between gap-4"
      style={{
        background: `linear-gradient(135deg, #090d16 0%, #0f172a 60%, ${accentColor}25 100%)`,
        borderColor: `${accentColor}40`,
      }}
    >
      <div className="flex items-center gap-4">
        <span className="text-3xl p-3 rounded-2xl bg-white/10 backdrop-blur-md shadow-inner select-none">
          👨‍🏫
        </span>
        <div>
          <div className="flex items-center gap-2">
            <span
              className="text-xs uppercase font-mono tracking-wider font-bold px-2 py-0.5 rounded"
              style={{
                backgroundColor: `${accentColor}25`,
                color: accentColor,
              }}
            >
              Teacher's Masterclass
            </span>
            <span className="text-xs text-slate-300">
              {courseLabel}
            </span>
          </div>
          <h2 className="text-xl font-bold text-white mt-1">
            Understanding {topicTitle}
          </h2>
          <p className="text-xs text-slate-300 mt-0.5">
            Explained in simple, normal language like talking to a friend · No dry textbook definitions · Live practice below.
          </p>
        </div>
      </div>
    </div>
  );
}
