import './UserCard.css';

export default function UserCard({ user, onClick }) {
  const { name, website, company } = user;

  return (
    <section className="userCard" onClick={() => onClick(user)}>
      <div className="userName">{name}</div>
      <a className="userWebsite" href={website}>{website}</a>
      <div className="userCompany">
        <h3 className="userCompName">{company.name}</h3>
        <p className="userCompCatchPhrase">{company.catchPhrase}</p>
        <p className="userCompBS">{company.bs}</p>
      </div>
    </section>
  );
}