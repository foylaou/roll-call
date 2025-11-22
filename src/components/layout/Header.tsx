// src/components/layout/Header.tsx
import { useAuth } from '../../hooks'
import { Link } from 'react-router'
import { ROUTES } from '../../config/routes'

export const Header = () => {
    const { profile, logout } = useAuth()

    return (
        <div className="navbar bg-base-100 shadow-lg">
            <div className="flex-1">
                <Link to="/" className="btn btn-ghost text-xl">
                    軍用點名系統
                </Link>
            </div>
            <div className="flex-none gap-2">
                {profile && (
                    <>
                        <div className="dropdown dropdown-end">
                            <div
                                tabIndex={0}
                                role="button"
                                className="btn btn-ghost btn-circle avatar placeholder"
                            >
                                <div className="bg-neutral text-neutral-content rounded-full w-10">
                  <span className="text-xl">
                    {profile.name?.charAt(0) || 'U'}
                  </span>
                                </div>
                            </div>
                            <ul
                                tabIndex={0}
                                className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52"
                            >
                                <li className="menu-title">
                                    <span>{profile.name}</span>
                                    <span className="text-xs opacity-60">{profile.role_name}</span>
                                </li>
                                <li>
                                    <Link to={ROUTES.SOLDIER.PROFILE}>個人資料</Link>
                                </li>
                                <li>
                                    <button onClick={logout}>登出</button>
                                </li>
                            </ul>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}
