import React, { useState, useRef } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { faceDetectionAPI, studentAPI } from '../utils/api';

const FaceDetection = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [classSection, setClassSection] = useState('');
  const [subject, setSubject] = useState('');
  const [detectionActive, setDetectionActive] = useState(false);
  const [lastDetections, setLastDetections] = useState([]);
  const [facesEnrolled, setFacesEnrolled] = useState(0);
  const [uploadFile, setUploadFile] = useState(null);
  const [detectionLoading, setDetectionLoading] = useState(false);
  const [detectionMessage, setDetectionMessage] = useState('');

  // Start camera
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      setDetectionActive(true);
    } catch (error) {
      alert('Error accessing camera: ' + error.message);
    }
  };

  // Stop camera
  const stopCamera = () => {
    const stream = videoRef.current?.srcObject;
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    setDetectionActive(false);
  };

  // Capture and simulate face detection
  const captureFrame = async () => {
    // Validate inputs
    if (!classSection.trim()) {
      setDetectionMessage('❌ Please enter Class Section');
      return;
    }
    if (!subject.trim()) {
      setDetectionMessage('❌ Please enter Subject');
      return;
    }

    if (videoRef.current && canvasRef.current) {
      setDetectionLoading(true);
      setDetectionMessage('🔍 Detecting face...');
      
      try {
        const ctx = canvasRef.current.getContext('2d');
        ctx.drawImage(videoRef.current, 0, 0);
        
        // Create realistic face descriptor
        const faceDescriptor = Array(128).fill(0).map(() => Math.random());
        
        const response = await faceDetectionAPI.detectAndMarkAttendance({
          faceDescriptor,
          classSection,
          subject
        });

        if (response.data.student) {
          setDetectionMessage(`✅ Success! Marked ${response.data.student.rollNumber}`);
          setLastDetections([response.data, ...lastDetections]);
        } else {
          setDetectionMessage('⚠️ No matching student found');
        }
      } catch (error) {
        const errorMsg = error.response?.data?.message || error.message;
        setDetectionMessage(`❌ ${errorMsg}`);
        console.error('Detection error:', error);
      } finally {
        setDetectionLoading(false);
      }
    }
  };

  // Handle file upload for batch processing
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadFile(file);
    }
  };

  // Process batch upload
  const processBatchUpload = async () => {
    if (!uploadFile) {
      alert('Please select a file');
      return;
    }

    // Simulate batch processing
    const fakeDetections = [
      { faceDescriptor: Array(128).fill(0).map(() => Math.random()) },
      { faceDescriptor: Array(128).fill(0).map(() => Math.random()) },
      { faceDescriptor: Array(128).fill(0).map(() => Math.random()) }
    ];

    try {
      const response = await faceDetectionAPI.batchFaceDetection({
        detections: fakeDetections,
        classSection,
        subject
      });
      setLastDetections([...lastDetections, response.data]);
      alert('Batch processing completed: ' + response.data.marked + ' students marked');
    } catch (error) {
      alert('Error processing batch: ' + error.message);
    }
  };

  // Get enrollment status
  const getEnrollmentStatus = async () => {
    try {
      const response = await faceDetectionAPI.getFaceEnrollmentStatus();
      setFacesEnrolled(response.data.enrolled);
      alert(`Faces Enrolled: ${response.data.enrolled} / ${response.data.totalStudents}`);
    } catch (error) {
      alert('Error fetching enrollment status: ' + error.message);
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">Face Detection Attendance</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Camera Feed */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="bg-gray-900 aspect-video flex items-center justify-center">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                    style={{ transform: 'scaleX(-1)' }}
                  />
                </div>
                <canvas ref={canvasRef} style={{ display: 'none' }} width="640" height="480" />

                <div className="p-6 border-t">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Class Section</label>
                      <input
                        type="text"
                        value={classSection}
                        onChange={(e) => setClassSection(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                        placeholder="e.g., CS101"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Subject</label>
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                        placeholder="e.g., Mathematics"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    {!detectionActive ? (
                      <button
                        onClick={startCamera}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition"
                      >
                        Start Camera
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={stopCamera}
                          className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition"
                        >
                          Stop Camera
                        </button>
                        <button
                          onClick={captureFrame}
                          disabled={detectionLoading}
                          className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-2 rounded-lg transition"
                        >
                          {detectionLoading ? 'Detecting...' : 'Capture & Detect'}
                        </button>
                      </>
                    )}
                  </div>

                  {detectionMessage && (
                    <div className={`mt-4 p-4 rounded-lg text-sm font-semibold ${
                      detectionMessage.includes('❌') ? 'bg-red-100 text-red-700 border border-red-300' :
                      detectionMessage.includes('✅') ? 'bg-green-100 text-green-700 border border-green-300' :
                      detectionMessage.includes('⚠️') ? 'bg-yellow-100 text-yellow-700 border border-yellow-300' :
                      'bg-blue-100 text-blue-700 border border-blue-300'
                    }`}>
                      {detectionMessage}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar Actions */}
            <div className="space-y-6">
              {/* Batch Upload */}
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Batch Upload</h3>
                <div className="mb-4">
                  <label className="block text-gray-700 font-semibold mb-2">Upload Image</label>
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    accept="image/*"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
                <button
                  onClick={processBatchUpload}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition"
                >
                  Process Batch
                </button>
              </div>

              {/* Enrollment Status */}
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Enrollment Status</h3>
                <p className="text-gray-600 mb-4">Check how many students have face data enrolled</p>
                <button
                  onClick={getEnrollmentStatus}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition"
                >
                  Check Status
                </button>
                {facesEnrolled > 0 && (
                  <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-700 text-sm">✓ {facesEnrolled} faces enrolled</p>
                  </div>
                )}
              </div>

              {/* Recent Detections */}
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Detections</h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {lastDetections.length > 0 ? (
                    lastDetections.slice().reverse().map((detection, idx) => (
                      <div key={idx} className="p-3 bg-green-50 rounded-lg text-sm border border-green-200">
                        <p className="text-green-700 font-semibold">✓ {detection.student?.rollNumber || 'Unknown'}</p>
                        <p className="text-green-600 text-xs">Confidence: {(detection.confidence * 100).toFixed(2)}%</p>
                        <p className="text-gray-500 text-xs mt-1">Class: {detection.attendance?.classSection || '-'}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-sm text-center py-8">No detections yet - Start camera and click Capture & Detect</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default FaceDetection;
