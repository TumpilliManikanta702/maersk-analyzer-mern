import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FileText, Search, Highlighter } from 'lucide-react';
import './App.css';

function App() {
  const [highlightedCitation, setHighlightedCitation] = useState(null);
  const [pdfContent, setPdfContent] = useState('');
  const [analysisData, setAnalysisData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const pdfResponse = await axios.get('http://localhost:5000/api/pdf-content');
        const analysisResponse = await axios.get('http://localhost:5000/api/analysis');
        
        setPdfContent(pdfResponse.data.content);
        setAnalysisData(analysisResponse.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCitationClick = (citationId) => {
    setHighlightedCitation(citationId);
    const pdfViewer = document.getElementById('pdf-viewer');
    if (pdfViewer) {
      pdfViewer.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderAnalysisWithCitations = (text) => {
    const parts = text.split(/(\[\d+\])/g);
    return parts.map((part, index) => {
      const match = part.match(/\[(\d+)\]/);
      if (match) {
        const citationNum = parseInt(match[1]);
        return (
          <span
            key={index}
            onClick={() => handleCitationClick(citationNum)}
            className="citation-badge"
            title={`Click to view citation ${citationNum}`}
          >
            {citationNum}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  const isLineHighlighted = (line) => {
    if (highlightedCitation !== 3) return false;
    return line.includes('Gain on sale of non-current assets') || 
           line.includes('etc., net') ||
           (line.includes('25') && line.includes('208'));
  };

  if (loading) {
    return (
      <div className="loading-container">
        <h2>Loading Maersk Analyzer...</h2>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="container">
        {/* Header */}
        <div className="header">
          <div className="header-content">
            <FileText className="header-icon" size={40} />
            <h1 className="header-title">Maersk Q2 2025 Report Analyzer</h1>
          </div>
          <p className="header-subtitle">Interactive PDF Analysis with Citation Highlighting - MERN Stack</p>
        </div>

        <div className="grid-container">
          {/* Left Side - PDF Viewer */}
          <div className="card">
            <div className="card-header card-header-blue">
              <h2 className="card-title">
                <FileText size={20} />
                PDF: Maersk Q2 2025 Interim Report
              </h2>
              <p className="card-subtitle">Page 15 — Condensed Income Statement</p>
            </div>
            
            <div id="pdf-viewer" className="pdf-viewer">
              {pdfContent.split('\n').map((line, index) => (
                <div
                  key={index}
                  className={`pdf-line ${isLineHighlighted(line) ? 'highlighted' : ''}`}
                >
                  {line || '\u00A0'}
                </div>
              ))}
            </div>

            {highlightedCitation === 3 && (
              <div className="highlight-notification">
                <div className="notification-content">
                  <Highlighter size={20} className="notification-icon" />
                  <div>
                    <p className="notification-title">Citation [3] Highlighted</p>
                    <p className="notification-text">
                      "Gain on sale of non-current assets, etc., net" shows USD 25m in Q2 2025 
                      compared to USD 208m in Q2 2024, reported separately from EBITDA.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Side - Analysis */}
          <div className="right-column">
            {/* Analysis Section */}
            <div className="card">
              <div className="card-header card-header-green">
                <h2 className="card-title">
                  <Search size={20} />
                  Analysis
                </h2>
              </div>
              
              <div className="card-content">
                {analysisData && renderAnalysisWithCitations(analysisData.text)}
              </div>

              <div className="tip-box">
                <p className="tip-text">
                  <strong>💡 Tip:</strong> Click on the numbered citations (e.g., [3]) to highlight 
                  the corresponding text in the PDF on the left.
                </p>
              </div>
            </div>

            {/* Findings Section */}
            <div className="card">
              <div className="card-header card-header-purple">
                <h2 className="card-title">Findings</h2>
              </div>
              
              <div className="findings-container">
                {analysisData && analysisData.findings.map((finding) => (
                  <div
                    key={finding.id}
                    className={`finding-card ${highlightedCitation === finding.id ? 'finding-active' : ''}`}
                    onClick={() => handleCitationClick(finding.id)}
                  >
                    <div className="finding-content">
                      <span className="finding-badge">{finding.id}</span>
                      <div className="finding-details">
                        <h3 className="finding-page">{finding.page}</h3>
                        <p className="finding-description">{finding.description}</p>
                        <div className="finding-quote">
                          "{finding.quote}"
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="footer">
          <p>📄 A.P. Møller - Mærsk A/S | Interim Report | 7 August 2025</p>
          <p className="tech-stack">Built with MERN Stack (MongoDB, Express, React, Node.js)</p>
        </div>
      </div>
    </div>
  );
}

export default App;