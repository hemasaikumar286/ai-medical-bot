function UploadCard({ onFileChange }) {
  return (
    <div className="border-2 border-dashed border-cyan-500/30 p-10 rounded-3xl bg-white/5 backdrop-blur-lg">

      <input
        type="file"
        accept=".pdf,.png,.jpg,.jpeg"
        onChange={onFileChange}
        className="text-white"
      />

    </div>
  );
}

export default UploadCard;