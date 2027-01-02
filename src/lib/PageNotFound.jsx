import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { setSEO } from '@/lib/seo';


export default function PageNotFound({}) {
    const location = useLocation();
    const pageName = location.pathname.substring(1);

    useEffect(() => {
        setSEO({ title: 'Stránka nenalezena', description: 'Požadovaná stránka nebyla nalezena.', robots: 'noindex, follow' });
    }, [location.pathname]);

    const { data: authData, isFetched } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try {
                const user = await base44.auth.me();
                return { user, isAuthenticated: true };
            } catch (error) {
                return { user: null, isAuthenticated: false };
            }
        }
    });
    return (
      
        <div className="flex min-h-[75svh] items-center justify-center bg-slate-50 px-6 pb-20 pt-28 lg:pt-36">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }} className="max-w-md w-full">
                <div className="text-center space-y-6">
                    {/* 404 Error Code */}
                    <div className="space-y-2">
                        <h1 className="text-7xl font-light text-slate-300">404</h1>
                        <div className="h-0.5 w-16 bg-slate-200 mx-auto"></div>
                    </div>
                    
                    {/* Main Message */}
                    <div className="space-y-3">
                        <h2 className="text-2xl font-medium text-slate-800">
                            Stránka nenalezena
                        </h2>
                        <p className="text-slate-600 leading-relaxed">
                            Stránka <span className="font-medium text-slate-700">"{pageName}"</span> v této aplikaci nebyla nalezena.
                        </p>
                    </div>
                    
                    {/* Admin Note */}
                    {isFetched && authData.isAuthenticated && authData.user?.role === 'admin' && (
                        <div className="mt-8 p-4 bg-slate-100 rounded-lg border border-slate-200">
                            <div className="flex items-start space-x-3">
                                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center mt-0.5">
                                    <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                                </div>
                                <div className="text-left space-y-1">
                                    <p className="text-sm font-medium text-slate-700">Admin Note</p>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        This could mean that the AI hasn't implemented this page yet. Ask it to implement it in the chat.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                    
                    {/* Action Button */}
                    <div className="pt-6">
                        <div className="flex flex-wrap items-center justify-center gap-3">
                          <Link
                              to="/"
                              className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors duration-200 hover:border-slate-300 hover:bg-slate-50"
                          >
                              Přejít na úvodní stránku MLŽIDLA.cz
                          </Link>
                          <Link
                              to="/katalog-mlzitek"
                              className="inline-flex items-center rounded-lg bg-[#082C3F] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#0d3f59]"
                          >
                              Prohlédnout katalog
                          </Link>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}