import HeaderBox from "@/components/ui/HeaderBox";
import TotalBalanceBox from "@/components/ui/TotalBalanceBox";
import React from "react";

const Home = () => {
  const loggedIn = { firstName: "Morris" };

  return (
    <section className="home">
      <div>
        <header className="home-header">
          <HeaderBox
            type="greeting"  // ✅ fixed
            title="Welcome"
            user={loggedIn?.firstName || "Guest"}
            subtext="Access and manage your account and transactions efficiently"
          />
          <TotalBalanceBox 
          accounts ={[]}
          totalBanks={1}
          totalCurrentBalance={1250.35}/>
        </header>
      </div>
    </section>
  );
};

export default Home;
