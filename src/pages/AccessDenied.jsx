const AccessDenied = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-red-500">403</h1>

        <p className="text-2xl mt-4">Access Denied</p>
      </div>
    </div>
  );
};

export default AccessDenied;
