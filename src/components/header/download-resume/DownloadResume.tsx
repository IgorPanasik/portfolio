import resumePdfEn from '@/assets/data/panasik_igor_resume.pdf';
import resumePdfRu from '@/assets/data/panasik_igor_resume_ru.pdf';
import ChevronDownIcon from '@/assets/icons/chevron-down.svg';
import FilePdfIcon from '@/assets/icons/file-pdf.svg';
import * as styles from '@/styles/layout/_Header.module.scss';
import { useEffect, useRef } from 'react';
import { CSSTransition } from 'react-transition-group';

interface IDownloadResume {
	setDownloadOpen: React.Dispatch<React.SetStateAction<boolean>>;
	setBurgerMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
	isMobile: boolean;
	burgerMenuOpen: boolean;
	downloadOpen: boolean;
}

export const DownloadResume = ({
	downloadOpen,
	setDownloadOpen,
	isMobile,
	burgerMenuOpen,
}: IDownloadResume) => {
	const downloadRef = useRef<HTMLButtonElement>(null);
	const nodeRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleClickOutside = (e: MouseEvent) => {
			if (
        downloadRef.current &&
				!downloadRef.current.contains(e.target as Node)
			) {
				setDownloadOpen(false);
			}
    };

		document.addEventListener('click', handleClickOutside);
		return () => document.removeEventListener('click', handleClickOutside);
	}, [setDownloadOpen]);

	useEffect(() => {
		if (!burgerMenuOpen) setDownloadOpen(false);
	}, [burgerMenuOpen, setDownloadOpen]);

	const handleClickDownload = (e: React.MouseEvent) => {
		e.stopPropagation();
		setDownloadOpen((prev) => !prev);
	};

	const handleDownloadFile = (file: string, fileName: string) => {
		const link = document.createElement('a');
		link.href = file;
		link.setAttribute('download', fileName);
		document.body.appendChild(link);
		link.click();
		link.remove();
	};

	return (
		<div
			className={`${styles.header__download} ${
				isMobile && burgerMenuOpen ? styles['download-show'] : ''
			}`}>
			<button
				ref={downloadRef}
				aria-expanded={downloadOpen}
				aria-controls='download-dropdown'
				aria-label={
					downloadOpen ? 'Close download options' : 'Open download options'
				}
				type='button'
				className={styles['header__download-button']}
				onClick={handleClickDownload}>
				Download Resume
				<span
					className={`${styles.chevron} ${
						downloadOpen ? styles['chevron-rotate'] : ''
					} `}
					aria-hidden='true'>
					<ChevronDownIcon />
				</span>
			</button>
			<CSSTransition
				in={downloadOpen}
				timeout={300}
				nodeRef={nodeRef}
				classNames={{
					enter: styles.dropdownEnter,
					enterActive: styles.dropdownEnterActive,
					exit: styles.dropdownExit,
					exitActive: styles.dropdownExitActive,
				}}
				unmountOnExit>
				<div
					ref={nodeRef}
					id='download-dropdown'
					role='menu'
					className={`${styles.header__dropdown} 
					`}>
					<button
						type='button'
						role='menuitem'
						className={styles['header__dropdown-item']}
						onClick={() =>
							handleDownloadFile(resumePdfEn, 'Panasik_Igor_Resume_EN.pdf')
						}>
						<FilePdfIcon />
						English
					</button>
					<button
						type='button'
						role='menuitem'
						className={styles['header__dropdown-item']}
						onClick={() =>
							handleDownloadFile(resumePdfRu, 'Panasik_Igor_Resume_RU.pdf')
						}>
						<FilePdfIcon />
						Russian
					</button>
				</div>
			</CSSTransition>
		</div>
	);
};
