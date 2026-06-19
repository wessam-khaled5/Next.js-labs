import { useRouter } from 'next/router';
import React from 'react';

const ErrorComponent = () => {
    const router = useRouter();

    return (
        <div className="text-center py-5">
            <h1 className='alert alert-danger fw-bold'>Error , Data Not Found</h1>
            <button className="btn btn-dark mt-3" onClick={() => router.replace("/")}>
                Back To Home
            </button>
        </div>
    );
};

export default ErrorComponent;