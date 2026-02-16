import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import useMaterialStore from '../store/useMaterialStore';
import { PlayCircle, FileText, Download, ExternalLink, AlertTriangle } from 'lucide-react';

const getGoogleDriveEmbedUrl = (url) => {
  if (!url) return null;
  let fileId = null;
  const patterns = [
    /drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/,
    /drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/,
    /docs\.google\.com\/(?:document|spreadsheets|presentation)\/d\/([a-zA-Z0-9_-]+)/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) { fileId = match[1]; break; }
  }
  if (!fileId) return null;
  return `https://drive.google.com/file/d/${fileId}/preview`;
};

const isGoogleDriveUrl = (url) => {
  if (!url) return false;
  return /drive\.google\.com|docs\.google\.com/.test(url);
};

const ViewMaterial = () => {
  const { courseId, materialId } = useParams();
  const location = useLocation();
  const { 
    materials,
    fetchMaterials,
    isLoading,
  } = useMaterialStore();

  const passedMaterial = location.state?.material || null;
  const passedAllMaterials = location.state?.allMaterials || null;

  useEffect(() => {
    if (courseId) {
      fetchMaterials(courseId);
    }
  }, [courseId, fetchMaterials]);

  const materialIndex = parseInt(materialId, 10);
  const currentMaterial = useMemo(() => {
    if (passedMaterial) return passedMaterial;
    const source = materials.length > 0 ? materials : (passedAllMaterials || []);
    if (!isNaN(materialIndex) && source.length > materialIndex) {
      return source[materialIndex];
    }
    return null;
  }, [passedMaterial, materials, passedAllMaterials, materialIndex]);

  const sidebarMaterials = materials.length > 0 ? materials : (passedAllMaterials || []);

  if (isLoading && !currentMaterial) {
    return <div className="text-center py-10">Loading material...</div>;
  }

  if (!currentMaterial) {
    return <div className="text-center py-10">Material not found.</div>;
  }

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const driveEmbedUrl = useMemo(() => getGoogleDriveEmbedUrl(currentMaterial?.url), [currentMaterial?.url]);
  const isDriveLink = isGoogleDriveUrl(currentMaterial?.url);
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [embedFailed, setEmbedFailed] = useState(false);

  const isVideo = currentMaterial.type?.toLowerCase() === 'video';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        
        {isVideo ? (
            <>
                <div className="aspect-video bg-black rounded-lg overflow-hidden shadow-lg">
                {currentMaterial.url ? (
                    <iframe 
                    src={currentMaterial.url.replace('watch?v=', 'embed/')} 
                    title={currentMaterial.title}
                    className="w-full h-full"
                    allowFullScreen
                    />
                ) : (
                    <div className="flex items-center justify-center h-96 bg-gray-900 text-white">
                    <PlayCircle className="h-20 w-20 opacity-50" />
                    <span className="ml-4 text-xl font-medium">Video Placeholder</span>
                    </div>
                )}
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{currentMaterial.title}</h1>
                    <div className="mt-2 text-sm text-gray-500">
                        <span>Posted by Instructor</span> • <span>{new Date().toLocaleDateString()}</span>
                    </div>
                </div>
            </>
        ) : (
            <>
                 <div className="bg-white rounded-lg shadow p-6 border border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-orange-100 rounded-lg text-orange-600">
                            <FileText className="h-8 w-8" />
                        </div>
                        <div>
                        <h1 className="text-2xl font-bold text-gray-900">{currentMaterial.title}</h1>
                        <p className="text-sm text-gray-500">Document</p>
                        </div>
                    </div>
                    {currentMaterial.url && (
                        <a 
                        href={currentMaterial.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                            <Download className="h-4 w-4 mr-2" />
                            Download
                        </a>
                    )}
                </div>

                <div className="bg-gray-100 rounded-lg h-[600px] overflow-hidden border-2 border-dashed border-gray-300">
                    {isDriveLink && driveEmbedUrl && !embedFailed ? (
                        <iframe
                            src={driveEmbedUrl}
                            title={currentMaterial.title}
                            className="w-full h-full"
                            allow="autoplay"
                            onError={() => setEmbedFailed(true)}
                        />
                    ) : (
                        <div className="flex items-center justify-center h-full">
                            <div className="text-center p-6">
                                {isDriveLink && embedFailed ? (
                                    <>
                                        <AlertTriangle className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
                                        <h3 className="text-lg font-medium text-gray-900">Unable to embed preview</h3>
                                        <p className="text-gray-500 mt-2">
                                            This file couldn't be embedded. Please view it directly on Google Drive.
                                        </p>
                                        <a href={currentMaterial.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-secondary transition-colors">
                                            <ExternalLink className="h-4 w-4" />
                                            Open in Google Drive
                                        </a>
                                    </>
                                ) : (
                                    <>
                                        <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                                        <h3 className="text-lg font-medium text-gray-900">Document Preview</h3>
                                        <p className="text-gray-500 mt-2">
                                            Preview not available. Please download the file to view it.
                                        </p>
                                        {currentMaterial.url && (
                                            <a href={currentMaterial.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-primary hover:underline">
                                                Open in new tab
                                            </a>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </>
        )}

        <div>
          <div className="mt-4 prose max-w-none text-gray-700">
            <p>{currentMaterial.description || 'No description provided.'}</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white shadow rounded-lg p-6 border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Course Materials</h3>
          <div className="space-y-4">
            {sidebarMaterials.map((item, idx) => (
              <Link
                key={item._id || idx}
                to={`/courses/${courseId}/materials/${idx}`}
                state={{ material: item, allMaterials: sidebarMaterials }}
                className={`flex items-start gap-3 p-3 rounded-lg transition-colors ${idx === materialIndex ? (isVideo ? 'bg-pink-50 border-l-4 border-primary' : 'bg-orange-50 border-l-4 border-orange-500') : 'hover:bg-gray-50'}`}
              >
                <div className={`flex-shrink-0 mt-1`}>
                    {item.type?.toLowerCase() === 'video' ? <PlayCircle className="h-5 w-5 text-gray-400" /> : <FileText className="h-5 w-5 text-gray-400" />}
                </div>
                <div>
                  <p className={`text-sm font-medium ${idx === materialIndex ? 'text-gray-900' : 'text-gray-900'}`}>{item.title}</p>
                  <p className="text-xs text-gray-500">{item.type?.toLowerCase() === 'video' ? 'Video' : 'Document'}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewMaterial;
