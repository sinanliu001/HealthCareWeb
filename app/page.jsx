'use client';

import React from 'react';
import Image from 'next/image'
import Chart from 'chart.js/auto';
export default function Page() {
  const [isButonActive, setIsButtonActive] = React.useState({
    overview: false,
    patients: true,
    schedule: false,
    messages: false
  });
  const [loading, setLoading] = React.useState(true);
  const [selectedPatient, setSelectedPatient] = React.useState({});
  const [patientsList, setPatientsList] = React.useState([]);

  React.useEffect(() => {
    // Set initial active button to "Patients"
    const getPatients = async () => {
      try {
        let username = 'coalition';
        let password = 'skills-test';
        let auth = btoa(`${username}:${password}`);
        const response = await fetch('https://fedskillstest.coalitiontechnologies.workers.dev', {
          method: 'GET',
          headers: {
            'Authorization': `Basic ${auth}`,
            'Content-Type': 'application/json'
          }
        });
        if (response.ok) {
          const data = await response.json();
          setPatientsList(data);
          setSelectedPatient(data[3]); // Select the Jessica Taylor
        } else {
          throw new Error('Network response was not ok');
        }
      } catch (error) {
        console.error('Error fetching patients data:', error);
      } finally {
        setLoading(false);
      }
    };
    getPatients();
  }, []);

  const handleButtonClick = (buttonName) => {
    setIsButtonActive(() => ({
      overview: false,
      patients: false,
      schedule: false,
      messages: false,
      [buttonName]: true
    }));
  }

  const handleSelectedPatient = (patient) => {
    setSelectedPatient(patient);
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  const a = () => new Chart(ctx, {
    type: 'line',
    data: data,
    options: {
      scales: {
        x: {
          type: 'time',
          min: new Date('2019-01-01').valueOf(),
          max: new Date('2019-12-31').valueOf()
        },
        y: {
          type: 'linear',
          min: 0,
          max: 100
        }
      }
    }
  });

  return (
    <>
      <header className="page-header">
        <div className="header-container">
          <div className="header-logo">
            <div className="header-image" />
          </div>
          <nav className="header-nav">
            <button className={isButonActive.overview ? "nav-button-active" : "nav-button-inactive"} onClick={() => handleButtonClick("overview")}>
              <div className="nav-button-content">
                <Image
                  src="/home_FILL0_wght300_GRAD0_opsz24.svg"
                  alt="overview-icon"
                  width={16}
                  height={16}
                />
                <span className="nav-text body-emphasized-14pt">
                  OverView
                </span>
              </div>
            </button>
            <button className={isButonActive.patients ? "nav-button-active" : "nav-button-inactive"} onClick={() => handleButtonClick("patients")}>
              <div className="nav-button-content">
                <Image
                  src="/group_FILL0_wght300_GRAD0_opsz24.svg"
                  alt="group-icon"
                  width={16}
                  height={16}
                />
                <span className="nav-text body-emphasized-14pt">
                  Patients
                </span>
              </div>
            </button>
            <button className={isButonActive.schedule ? "nav-button-active" : "nav-button-inactive"} onClick={() => handleButtonClick("schedule")}>
              <div className="nav-button-content">

                <Image
                  src="/calendar_today_FILL0_wght300_GRAD0_opsz24.svg"
                  alt="schedule-icon"
                  width={16}
                  height={16}
                />
                <span className="nav-text body-emphasized-14pt">
                  Schedule
                </span>
              </div>
            </button>
            <button className={isButonActive.messages ? "nav-button-active" : "nav-button-inactive"} onClick={() => handleButtonClick("messages")}>
              <div className="nav-button-content">

                <Image
                  src="/chat_bubble_FILL0_wght300_GRAD0_opsz24.svg"
                  alt="messages-icon"
                  width={16}
                  height={16}
                />
                <span className="nav-text body-emphasized-14pt">
                  Messages
                </span>
              </div>

            </button>
          </nav>
          <div className="header-profile">
            <Image
              src="/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc.png"
              alt="profile-image"
              width={44}
              height={44}
            />
            <div className="profile-text">
              <span className="profile-name body-emphasized-14pt">Dr. Jose Simmons</span>
              <span className="profile-role body-regular-12pt">General Practitioner</span>
            </div>
            <Image
              src="/settings_FILL0_wght300_GRAD0_opsz24/settings_FILL0_wght300_GRAD0_opsz24.png"
              alt="setting-icon"
              width={19}
              height={20}
            />
            <Image
              src="/more_vert_FILL0_wght300_GRAD0_opsz24/more_vert_FILL0_wght300_GRAD0_opsz24@2x.png"
              alt="more-icon"
              width={4}
              height={18}
            />
          </div>
        </div>

      </header>
      <div className="page-content">
        <div className="patients-container">
          <div className="patients-header">
            <span className="patients-title card-title-24pt">Patients</span>
            <Image
              src="/search_FILL0_wght300_GRAD0_opsz24/search_FILL0_wght300_GRAD0_opsz24.png"
              alt="search-icon"
              width={18}
              height={18}
            />
          </div>
          <div className="patients-list">
            {patientsList.map((patient, index) => (
              <div key={index} className={`patient-card ${selectedPatient.name === patient.name && "patient-list-item-selected"}`}>
                <div
                  className="patient-list-item"
                  onClick={() => handleSelectedPatient(patient)}
                >
                  <Image
                    src={patient.profile_picture}
                    alt={`${patient.name}-avatar`}
                    width={44}
                    height={44}
                    className="patient-avatar"
                  />
                  <div className="patient-list-info">
                    <span className="patient-name body-emphasized-14pt">{patient.name}</span>
                    <span className="patient-age body-regular-12pt">{`${patient.gender} ${patient.age}`}</span>
                  </div>
                </div>
                <button className="more-horizontal-button">
                  <Image
                    src="/more_horiz_FILL0_wght300_GRAD0_opsz24.svg"
                    alt="more-horiz-icon"
                    width={18}
                    height={4}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="patient-details-container">
          <div className="diagnosis-history-container">
            <div className="diagnosis-history-title card-title-24pt">
              Diagnosis History
            </div>
            <div className="diagnosis-history-blood-pressure">
              Blood Pressure
              <a />
            </div>
            <div className="diagnosis-history-more-info-container">
              <div className="diagnosis-history-respiratory-rate">
              </div>
              <div className="diagnosis-history-temperature">
              </div>
              <div className="diagnosis-history-heart-rate">
              </div>
            </div>
          </div>
          <div className="diagnostic-list-container">
            Diagnostic List
          </div>
        </div>
        <div className="patient-information-container">
          <div className="patient-information-profile">
            <Image
              src={selectedPatient.profile_picture}
              alt={`${selectedPatient.name}-avatar`}
              width={200}
              height={200}
            />
            <span className="patient-information-name card-title-24pt">{selectedPatient.name}</span>
          </div>
          <div className="patient-information-content">
            <div className="patient-information-item">
              <span className="info-label body-regular-12pt">Full Name</span>
              <span className="info-value body-emphasized-14pt">Kristin Watson</span>
            </div>
            <div className="patient-information-item">
              <span className="info-label body-regular-12pt">Email</span>
              <span className="info-value body-emphasized-14pt">
              </span>
            </div>
          </div>
        </div>
      </div >
    </>
  );
}