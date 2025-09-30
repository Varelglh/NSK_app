const InfoItem = ({ label, value }) => (
  <div>
    <p className="m-0 text-sm text-gray-500">{label}</p>
    <p className="text-base font-semibold text-gray-900">{value}</p>
  </div>
);

export default InfoItem;
