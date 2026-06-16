import contactImg from "./Contact.png";

const ContactsPage = () => {
  return (
    <div className="my-10 px-6">
      <h2 className="text-2xl font-bold mb-4">Contacts</h2>
      <img
        src={contactImg}
        alt="Contact Gift Galore"
        className="w-full h-96 object-contain border rounded"
      />
    </div>
  );
};

export default ContactsPage;
